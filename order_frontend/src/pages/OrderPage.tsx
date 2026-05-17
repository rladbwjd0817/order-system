import { useEffect, useState, useCallback, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import type { Company, FavoriteProduct, Product, OrderItemState } from '../types';
import { getCompany, getCompanyProducts, getAllProducts, postOrder } from '../api';
import OrderItem from '../components/OrderItem';

function createItem(): OrderItemState {
  return {
    id: crypto.randomUUID(),
    useOther: false,
    favoriteCode: '',
    otherCode: '',
    widthType: 'preset',
    widthPreset: '',
    widthCustom: '',
    lengthType: 'preset',
    lengthPreset: '',
    lengthCustom: '',
    rolls: '',
  };
}

type SubmitStatus = 'idle' | 'loading' | 'success' | 'error';

export default function OrderPage() {
  const { authCode } = useParams<{ authCode: string }>();
  const navigate = useNavigate();

  const [company, setCompany] = useState<Company | null>(null);
  const [favoriteProducts, setFavoriteProducts] = useState<FavoriteProduct[]>([]);
  const [allProducts, setAllProducts] = useState<Product[] | null>(null);
  const [pageError, setPageError] = useState<string | null>(null);
  const [pageLoading, setPageLoading] = useState(true);

  const [items, setItems] = useState<OrderItemState[]>([createItem()]);
  const [deliverToName, setDeliverToName] = useState('');
  const [deliverToAddress, setDeliverToAddress] = useState('');
  const [status, setStatus] = useState<SubmitStatus>('idle');
  const [statusMessage, setStatusMessage] = useState('');
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (!authCode) { navigate('/404'); return; }
    Promise.all([
      getCompany(authCode),
      getCompanyProducts(authCode),
    ])
      .then(([co, prods]) => {
        setCompany(co);
        setFavoriteProducts(prods.products.slice(0, 10));
      })
      .catch(err => {
        if (err.message === '404') setPageError('존재하지 않는 인증번호입니다.');
        else setPageError('데이터를 불러오는 데 실패했습니다.');
      })
      .finally(() => setPageLoading(false));
  }, [authCode, navigate]);

  const handleLoadAllProducts = useCallback(async () => {
    if (allProducts) return;
    try {
      const data = await getAllProducts();
      setAllProducts(data.products);
    } catch {
      setAllProducts([]);
    }
  }, [allProducts]);

  function updateItem(id: string, patch: Partial<OrderItemState>) {
    setItems(prev => prev.map(it => it.id === id ? { ...it, ...patch } : it));
  }
  function addItem() { setItems(prev => [...prev, createItem()]); }
  function removeItem(id: string) { setItems(prev => prev.filter(it => it.id !== id)); }

  function showToast(message: string, isSuccess: boolean) {
    setStatus(isSuccess ? 'success' : 'error');
    setStatusMessage(message);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setStatus('idle'), 4000);
  }

  function resolveProduct(item: OrderItemState): { productCode: string; productName: string } | null {
    if (item.useOther) {
      const found = allProducts?.find(p => p.productCode === item.otherCode);
      if (!found) return null;
      return { productCode: found.productCode, productName: found.displayName };
    }
    const found = favoriteProducts.find(p => p.productCode === item.favoriteCode);
    if (!found) return null;
    return { productCode: found.productCode, productName: found.officialName };
  }

  function getWidth(item: OrderItemState): number | null {
    const raw = item.widthType === 'preset' ? item.widthPreset : item.widthCustom;
    const n = parseInt(raw, 10);
    return isNaN(n) || n <= 0 ? null : n;
  }
  function getLength(item: OrderItemState): number | null {
    const raw = item.lengthType === 'preset' ? item.lengthPreset : item.lengthCustom;
    const n = parseInt(raw, 10);
    return isNaN(n) || n <= 0 ? null : n;
  }

  async function handleSubmit() {
    if (!authCode) return;

    for (let i = 0; i < items.length; i++) {
      const item = items[i];
      if (!resolveProduct(item)) {
        showToast(`주문 ${i + 1}: 제품명을 선택해 주세요.`, false); return;
      }
      if (getWidth(item) === null) {
        showToast(`주문 ${i + 1}: 가로 값을 입력해 주세요.`, false); return;
      }
      if (getLength(item) === null) {
        showToast(`주문 ${i + 1}: 길이 값을 입력해 주세요.`, false); return;
      }
      const rolls = parseInt(item.rolls, 10);
      if (isNaN(rolls) || rolls <= 0) {
        showToast(`주문 ${i + 1}: 롤 수를 입력해 주세요.`, false); return;
      }
    }

    // 납품처 이름/주소를 단일 deliverTo 필드로 결합
    const name = deliverToName.trim();
    const address = deliverToAddress.trim();
    const combinedDeliverTo = [name, address].filter(Boolean).join(' / ') || undefined;

    setStatus('loading');
    try {
      const requests = items.map(item => {
        const prod = resolveProduct(item)!;
        return postOrder({
          authCode,
          productCode: prod.productCode,
          productName: prod.productName,
          width: getWidth(item)!,
          length: getLength(item)!,
          rolls: parseInt(item.rolls, 10),
          deliverTo: combinedDeliverTo,
        });
      });
      const results = await Promise.all(requests);
      const allOk = results.every(r => r.success);

      if (allOk) {
        showToast(`${results.length}건의 주문이 완료되었습니다.`, true);
        setItems([createItem()]);
        setDeliverToName('');
        setDeliverToAddress('');
      } else {
        const failCount = results.filter(r => !r.success).length;
        showToast(`${failCount}건 주문 처리 중 오류가 발생했습니다.`, false);
      }
    } catch {
      showToast('주문 처리 중 오류가 발생했습니다.', false);
    }
  }

  if (pageLoading) {
    return (
      <div className="status-page status-page--loading">
        <div className="spinner" />
        <p>주문 정보를 불러오는 중입니다...</p>
      </div>
    );
  }

  if (pageError || !company) {
    return (
      <div className="status-page">
        <div className="status-page__icon">⚠️</div>
        <h2 className="status-page__title">접근할 수 없습니다</h2>
        <p className="status-page__desc">{pageError}</p>
      </div>
    );
  }

  const isSubmitting = status === 'loading';
  const companyInitial = company.companyName.charAt(0);

  return (
    <div className="page">
      <header className="hero">
        <div className="hero__inner">
          <span className="hero__badge">ONLINE ORDER · 온라인 주문</span>
          <div className="hero__brand">
            <div className="hero__logo" aria-hidden>{companyInitial}</div>
            <div className="hero__text">
              <h1 className="hero__title">{company.companyName}</h1>
              <p className="hero__sub">{company.address}</p>
            </div>
          </div>
        </div>
      </header>

      <main className="container">
        <div className="section-title">
          <span className="section-title__main">주문서 작성</span>
          <span className="section-title__sub">필요한 항목을 입력해 주세요</span>
        </div>

        <div className="items">
          {items.map((item, idx) => (
            <OrderItem
              key={item.id}
              index={idx}
              item={item}
              favoriteProducts={favoriteProducts}
              allProducts={allProducts}
              onLoadAllProducts={handleLoadAllProducts}
              onRemove={() => removeItem(item.id)}
              onChange={patch => updateItem(item.id, patch)}
              canRemove={items.length > 1}
              disabled={isSubmitting}
            />
          ))}
        </div>

        <button
          type="button"
          className="add-btn"
          onClick={addItem}
          disabled={isSubmitting}
        >
          <span className="add-btn__plus">+</span>
          주문 항목 추가
        </button>

        <div className="deliver-card">
          <span className="deliver-card__label">납품처</span>
          <span className="deliver-card__hint">
            동일한 회사명이 있을 수 있으니 주소를 함께 입력해 주세요.<br />
            미입력 시 주문처({company.companyName})와 동일하게 처리됩니다.
          </span>

          <div className="deliver-card__field">
            <label className="deliver-card__sublabel" htmlFor="deliver-name">회사명</label>
            <input
              id="deliver-name"
              type="text"
              placeholder="납품받을 회사명 (선택)"
              value={deliverToName}
              onChange={e => setDeliverToName(e.target.value)}
              className="input input--full"
              disabled={isSubmitting}
            />
          </div>

          <div className="deliver-card__field">
            <label className="deliver-card__sublabel" htmlFor="deliver-address">주소</label>
            <input
              id="deliver-address"
              type="text"
              placeholder="예) 서울시 강남구 ○○로 123 (선택)"
              value={deliverToAddress}
              onChange={e => setDeliverToAddress(e.target.value)}
              className="input input--full"
              disabled={isSubmitting}
            />
          </div>
        </div>

        <button
          type="button"
          className="submit-btn"
          onClick={handleSubmit}
          disabled={isSubmitting}
        >
          {isSubmitting ? '주문 처리 중...' : '주문하기'}
        </button>
      </main>

      {(status === 'success' || status === 'error') && (
        <div className={`toast toast--${status}`} role="status">
          {statusMessage}
        </div>
      )}
    </div>
  );
}
