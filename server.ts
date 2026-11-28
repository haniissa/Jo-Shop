import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { getRequestListener, serve } from '@hono/node-server';
import { serveStatic } from '@hono/node-server/serve-static';
import {
  ARTISAN_CHRONICLES,
  BOUTIQUES,
  PRODUCTS,
  REVIEWS,
} from './src/data/catalog';
import type {
  CheckoutOrderPayload,
  CorporateInquiryPayload,
} from './src/types/store';
import {
  calculateCartSubtotalJod,
  calculateShippingJod,
  filterProducts,
  validateCheckoutOrder,
  validateCorporateInquiry,
  validateEmailAddress,
} from './src/utils/storeLogic';

const app = new Hono();

app.use('/api/*', cors());

// In-memory store for session submissions (RFQs, orders, newsletter)
const corporateInquiries: Array<CorporateInquiryPayload & { referenceId: string; submittedAt: string }> = [];
const orders: Array<CheckoutOrderPayload & { orderNumber: string; totalJod: number; shippingJod: number; createdAt: string }> = [];
const subscribers = new Set<string>();

app.get('/api/health', (c) =>
  c.json({
    status: 'ok',
    service: 'jo-shop-hono',
    timestamp: new Date().toISOString(),
  }),
);

app.get('/api/catalog', (c) => {
  const category = (c.req.query('category') || 'all') as
    | 'all'
    | 'ceramics'
    | 'textiles'
    | 'gourmet'
    | 'apothecary'
    | 'gifts';
  const q = c.req.query('q') || '';
  const products = filterProducts(PRODUCTS, category, q);

  return c.json({
    products,
    boutiques: BOUTIQUES,
    reviews: REVIEWS,
    chronicles: ARTISAN_CHRONICLES,
  });
});

app.post('/api/corporate-inquiries', async (c) => {
  const body = (await c.req.json().catch(() => null)) as CorporateInquiryPayload | null;
  if (!body) {
    return c.json({ ok: false, error: 'Invalid JSON payload' }, 400);
  }

  const invalid = validateCorporateInquiry(body);
  if (invalid.length > 0) {
    return c.json({ ok: false, error: 'Missing required fields', invalidFields: invalid }, 400);
  }

  const referenceId = `KAFD-VIP-${String(1001 + corporateInquiries.length)}`;
  const submittedAt = new Date().toISOString();
  corporateInquiries.push({ ...body, referenceId, submittedAt });

  return c.json(
    {
      ok: true,
      referenceId,
      submittedAt,
      message: {
        en: 'Inquiry dispatched to Jo Shop VIP Concierge. We will message your WhatsApp within 2 hours.',
        ar: 'تم إرسال طلبكم إلى فريق خدمة كبار الشخصيات في جو شوب. سنتواصل معكم عبر واتساب خلال ساعتين.',
      },
    },
    201,
  );
});

app.post('/api/orders', async (c) => {
  const body = (await c.req.json().catch(() => null)) as CheckoutOrderPayload | null;
  if (!body) {
    return c.json({ ok: false, error: 'Invalid JSON payload' }, 400);
  }

  const invalid = validateCheckoutOrder(body);
  if (invalid.length > 0) {
    return c.json({ ok: false, error: 'Invalid checkout details', invalidFields: invalid }, 400);
  }

  const subtotalJod = calculateCartSubtotalJod(body.items, PRODUCTS);
  const shippingJod = calculateShippingJod(subtotalJod, body.deliveryMethod);
  const totalJod = subtotalJod + shippingJod;
  const orderNumber = `JO-${String(10420 + orders.length)}`;
  const createdAt = new Date().toISOString();

  orders.push({ ...body, orderNumber, totalJod, shippingJod, createdAt });

  const estimatedDelivery =
    body.deliveryMethod === 'hotel_concierge'
      ? {
          en: 'Same-day Amman hotel concierge delivery (2–4 hours)',
          ar: 'توصيل في نفس اليوم لفندقك في عمّان (2–4 ساعات)',
        }
      : body.deliveryMethod === 'boutique_pickup'
        ? {
            en: 'Ready in 1 hour at Downtown Zahran or City Mall Boutique',
            ar: 'جاهز للاستلام خلال ساعة في فرع شارع زهران أو سيتي مول',
          }
        : {
            en: '3–5 business days via DHL Express Worldwide',
            ar: '3–5 أيام عمل عبر الشحن الدولي السريع DHL',
          };

  return c.json(
    {
      ok: true,
      orderNumber,
      totalJod,
      shippingJod,
      deliveryMethod: body.deliveryMethod,
      estimatedDelivery,
      createdAt,
    },
    201,
  );
});

app.post('/api/newsletter', async (c) => {
  const body = (await c.req.json().catch(() => null)) as { email?: string } | null;
  const email = body?.email?.trim() || '';
  if (!validateEmailAddress(email)) {
    return c.json({ ok: false, error: 'Please provide a valid email address.' }, 400);
  }

  subscribers.add(email.toLowerCase());
  return c.json(
    {
      ok: true,
      email,
      message: {
        en: 'Welcome to The Heritage Circle. Your artisan journal invite is on its way.',
        ar: 'أهلاً بك في دائرة التراث. ستصلك نشرة الحرفيين وإصدارات جو شوب الحصرية قريباً.',
      },
    },
    201,
  );
});

const PORT = Number(process.env.PORT || 3000);
const IS_PROD = process.env.NODE_ENV === 'production';

async function startServer() {
  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });

    const honoListener = getRequestListener(app.fetch);

    const server = http.createServer((req, res) => {
      const url = req.url || '/';
      if (url.startsWith('/api/')) {
        void honoListener(req, res);
        return;
      }
      vite.middlewares(req, res, () => {
        res.statusCode = 404;
        res.end('Not Found');
      });
    });

    server.listen(PORT, '0.0.0.0', () => {
      console.log(`Jo Shop (Hono.js + Vite) listening on http://localhost:${PORT}`);
    });
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use('/*', serveStatic({ root: './dist' }));
    app.get('*', (c) => {
      const indexPath = path.join(distDir, 'index.html');
      if (fs.existsSync(indexPath)) {
        return c.html(fs.readFileSync(indexPath, 'utf-8'));
      }
      return c.text('Build not found. Run npm run build first.', 404);
    });

    serve(
      {
        fetch: app.fetch,
        port: PORT,
        hostname: '0.0.0.0',
      },
      () => {
        console.log(`Jo Shop (Hono.js Production) listening on http://localhost:${PORT}`);
      },
    );
  }
}

void startServer();
