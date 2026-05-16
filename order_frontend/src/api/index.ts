import type { Company, FavoriteProduct, Product, OrderRequest, OrderResponse } from '../types';

const BASE_URL = 'https://api.green.com';
const IS_DEV = import.meta.env.DEV;

// ── 개발용 Mock 데이터 ──────────────────────────────────────────
const MOCK_COMPANY: Company = {
  companyId: 1,
  companyName: 'A회사 (개발용)',
  authCode: 'dev',
  address: '서울시 강남구',
};

const MOCK_FAVORITE_PRODUCTS: FavoriteProduct[] = [
  { productCode: 'NY-90', displayName: '나일90', officialName: '나일론 90' },
  { productCode: 'PL-200', displayName: '폴리200', officialName: '폴리에스터 200' },
  { productCode: 'CT-100', displayName: '면100', officialName: '면 100' },
  { productCode: 'SP-50', displayName: '스판50', officialName: '스판덱스 50' },
];

const MOCK_ALL_PRODUCTS: Product[] = [
  { productCode: 'NY-90', displayName: '나일론 90' },
  { productCode: 'PL-200', displayName: '폴리에스터 200' },
  { productCode: 'CT-100', displayName: '면 100' },
  { productCode: 'SP-50', displayName: '스판덱스 50' },
  { productCode: 'WL-300', displayName: '울 300' },
  { productCode: 'SK-150', displayName: '실크 150' },
  { productCode: 'LN-80', displayName: '린넨 80' },
];

function delay(ms = 300) {
  return new Promise(resolve => setTimeout(resolve, ms));
}
// ──────────────────────────────────────────────────────────────

export async function getCompany(authCode: string): Promise<Company> {
  if (IS_DEV) {
    await delay();
    return { ...MOCK_COMPANY, authCode };
  }
  const res = await fetch(`${BASE_URL}/api/companies/${authCode}`);
  if (!res.ok) throw new Error(`${res.status}`);
  return res.json();
}

export async function getCompanyProducts(authCode: string): Promise<{ products: FavoriteProduct[] }> {
  if (IS_DEV) {
    await delay();
    return { products: MOCK_FAVORITE_PRODUCTS };
  }
  const res = await fetch(`${BASE_URL}/api/companies/${authCode}/products`);
  if (!res.ok) throw new Error(`${res.status}`);
  return res.json();
}

export async function getAllProducts(): Promise<{ products: Product[] }> {
  if (IS_DEV) {
    await delay();
    return { products: MOCK_ALL_PRODUCTS };
  }
  const res = await fetch(`${BASE_URL}/api/products`);
  if (!res.ok) throw new Error(`${res.status}`);
  return res.json();
}

export async function postOrder(order: OrderRequest): Promise<OrderResponse> {
  if (IS_DEV) {
    await delay(600);
    console.log('[DEV] 주문 데이터:', order);
    return { success: true, message: '주문이 완료되었습니다.', orderDate: new Date().toISOString().slice(0, 10) };
  }
  const res = await fetch(`${BASE_URL}/api/orders`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(order),
  });
  if (!res.ok) throw new Error(`${res.status}`);
  return res.json();
}
