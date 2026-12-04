import axios from 'axios';
import dayjs from 'dayjs';
import { products } from '../productsFilterShow';

const CART_KEY = 'pixel_store_cart';
const ORDERS_KEY = 'pixel_store_orders';

const DELIVERY_OPTIONS_BASE = [
  { id: '1', deliveryDays: 7, priceCents: 0 },
  { id: '2', deliveryDays: 3, priceCents: 499 },
  { id: '3', deliveryDays: 1, priceCents: 999 },
];

function getDeliveryOptions() {
  return DELIVERY_OPTIONS_BASE.map((opt) => ({
    ...opt,
    estimatedDeliveryTimeMs: dayjs().add(opt.deliveryDays, 'days').valueOf(),
  }));
}

function getStoredCart() {
  try {
    const raw = localStorage.getItem(CART_KEY);
    if (raw !== null) {
      const saved = JSON.parse(raw);
      if (Array.isArray(saved)) return saved;
    }
  } catch {}
  return [
    { productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6', quantity: 2, deliveryOptionId: '1' },
    { productId: '15b6fc6f-327a-4ec4-896f-486349e85a3d', quantity: 1, deliveryOptionId: '2' },
  ];
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

function getStoredOrders() {
  try {
    const saved = JSON.parse(localStorage.getItem(ORDERS_KEY));
    if (Array.isArray(saved)) return saved;
  } catch {}
  return [];
}

function saveOrders(orders) {
  localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
}

function expandCart(cart) {
  return cart
    .map((item) => {
      const product = products.find((p) => p.id === item.productId);
      return product ? { ...item, product } : null;
    })
    .filter(Boolean);
}

function calculatePaymentSummary(cart) {
  const options = getDeliveryOptions();
  let totalItems = 0;
  let productCostCents = 0;
  let shippingCostCents = 0;

  cart.forEach((item) => {
    const product = products.find((p) => p.id === item.productId);
    const option = options.find((o) => o.id === item.deliveryOptionId) || options[0];
    if (product) {
      totalItems += item.quantity;
      productCostCents += product.priceCents * item.quantity;
      shippingCostCents += option.priceCents;
    }
  });

  const totalCostBeforeTaxCents = productCostCents + shippingCostCents;
  const taxCents = Math.round(totalCostBeforeTaxCents * 0.1);
  const totalCostCents = totalCostBeforeTaxCents + taxCents;

  return {
    totalItems,
    productCostCents,
    shippingCostCents,
    totalCostBeforeTaxCents,
    taxCents,
    totalCostCents,
  };
}

axios.defaults.adapter = async (config) => {
  const url = config.url || '';
  const method = (config.method || 'get').toLowerCase();
  const data = typeof config.data === 'string' ? JSON.parse(config.data) : config.data;

  if (method === 'get' && url.startsWith('/api/cart-items')) {
    const cart = getStoredCart();
    return { data: expandCart(cart), status: 200, statusText: 'OK', headers: {}, config };
  }

  if (method === 'post' && url === '/api/cart-items') {
    const cart = getStoredCart();
    const existing = cart.find((item) => item.productId === data.productId);
    if (existing) {
      existing.quantity += Number(data.quantity || 1);
    } else {
      cart.push({
        productId: data.productId,
        quantity: Number(data.quantity || 1),
        deliveryOptionId: '1',
      });
    }
    saveCart(cart);
    return { data: expandCart(cart), status: 201, statusText: 'Created', headers: {}, config };
  }

  if (method === 'put' && url.startsWith('/api/cart-items/')) {
    const productId = url.replace('/api/cart-items/', '');
    const cart = getStoredCart();
    const item = cart.find((i) => i.productId === productId);
    if (item) {
      if (data.quantity !== undefined) item.quantity = Math.max(1, Number(data.quantity));
      if (data.deliveryOptionId !== undefined) item.deliveryOptionId = data.deliveryOptionId;
      saveCart(cart);
    }
    return { data: expandCart(cart), status: 200, statusText: 'OK', headers: {}, config };
  }

  if (method === 'delete' && url.startsWith('/api/cart-items/')) {
    const productId = url.replace('/api/cart-items/', '');
    const cart = getStoredCart().filter((i) => i.productId !== productId);
    saveCart(cart);
    return { data: expandCart(cart), status: 200, statusText: 'OK', headers: {}, config };
  }

  if (method === 'get' && url.startsWith('/api/delivery-options')) {
    return { data: getDeliveryOptions(), status: 200, statusText: 'OK', headers: {}, config };
  }

  if (method === 'get' && url === '/api/payment-summary') {
    const cart = getStoredCart();
    return { data: calculatePaymentSummary(cart), status: 200, statusText: 'OK', headers: {}, config };
  }

  if (method === 'get' && url.startsWith('/api/orders')) {
    return { data: getStoredOrders(), status: 200, statusText: 'OK', headers: {}, config };
  }

  if (method === 'post' && url === '/api/orders') {
    const cart = getStoredCart();
    if (cart.length > 0) {
      const options = getDeliveryOptions();
      const summary = calculatePaymentSummary(cart);
      const newOrder = {
        id: crypto.randomUUID(),
        orderTimeMs: Date.now(),
        totalCostCents: summary.totalCostCents,
        products: cart.map((item) => {
          const product = products.find((p) => p.id === item.productId);
          const option = options.find((o) => o.id === item.deliveryOptionId) || options[0];
          return {
            product,
            quantity: item.quantity,
            estimatedDeliveryTimeMs: option.estimatedDeliveryTimeMs,
          };
        }),
      };
      const orders = getStoredOrders();
      orders.unshift(newOrder);
      saveOrders(orders);
      localStorage.setItem(CART_KEY, JSON.stringify([]));
    }
    return { data: { success: true }, status: 201, statusText: 'Created', headers: {}, config };
  }

  return { data: null, status: 404, statusText: 'Not Found', headers: {}, config };
};