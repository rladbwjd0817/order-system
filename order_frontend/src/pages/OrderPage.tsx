import { useEffect, useState, useCallback, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import type { CSSProperties } from 'react';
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

const styles: Record<string, CSSProperties> = {
  page: { minHeight: '100vh', background: '#f1f8e9', paddingBottom: 60 },
  header: {
    background: '#2e7d32',
    color: '#fff',
    padding: '20px 24px',
    display: 'flex',
    flexDirection: 'column',
    gap: 4,
  },
  headerTitle: { fontSize: 22, fontWeight: 700, margin: 0 },
  headerSub: { fontSize: 14, opacity: 0.85, margin: 0 },
  container: { maxWidth: 700, margin: '0 auto', padding: '28px 16px' },
  sectionTitle: { fontSize: 18, fontWeight: 700, color: '#1b5e20', marginBottom: 16 },
  itemsStack: { display: 'flex', flexDirection: 'column', gap: 16 },
  addBtn: {
    marginTop: 12,
    width: '100%',
    padding: '12px',
    border: '2px dashed #81c784',
    borderRadius: 12,
    background: 'none',
    color: '#2e7d32',
    fontSize: 15,
    fontWeight: 600,
    cursor: 'pointer',
    transition: 'all 0.15s',
  },
  deliverCard: {
    background: '#fff',
    border: '1.5px solid #c8e6c9',
    borderRadius: 12,
    padding: '20px 24px',
    marginTop: 24,
    display: 'flex',
    flexDirection: 'column',
    gap: 10,
  },
  deliverLabel: { fontSize: 14, fontWeight: 600, color: '#1b5e20' },
  deliverHint: { fontSize: 12, color: '#888' },
  deliverInput: {
    padding: '10px 14px',
    border: '1.5px solid #a5d6a7',
    borderRadius: 8,
    fontSize: 14,
    outline: 'none',
    color: '#1b5e20',
    width: '100%',
    boxSizing: 'border-box',
  },
  submitBtn: {
    marginTop: 24,
    width: '100%',
    padding: '16px',
    background: '#2e7d32',
    color: '#fff',
    border: 'none',
    borderRadius: 12,
    fontSize: 17,
    fontWeight: 700,
    cursor: 'pointer',
    transition: 'all 0.15s',
    letterSpacing: '0.5px',
  },
  submitBtnDisabled: { background: '#a5d6a7', cursor: 'not-allowed' },
  toast: {
    position: 'fixed',
    bottom: 30,
    left: '50%',
    transform: 'translateX(-50%)',
    padding: '14px 28px',
    borderRadius: 12,
    fontSize: 15,
    fontWeight: 600,
    zIndex: 1000,
    boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
    whiteSpace: 'nowrap',
  },
  toastSuccess: { background: '#2e7d32', color: '#fff' },
  toastError: { background: '#c62828', color: '#fff' },
  loading: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: '#f1f8e9',
    color: '#2e7d32',
    fontSize: 16,
  },
  errorPage: {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    background: '#f1f8e9',
    gap: 12,
    padding: 24,
    textAlign: 'center',
  },
};

export default function OrderPage() {
  const { authCode } = useParams<{ authCode: string }>();
  const navigate = useNavigate();

  const [company, setCompany] = useState<Company | null>(null);
  const [favoriteProducts, setFavoriteProducts] = useState<FavoriteProduct[]>([]);
  const [allProducts, setAllProducts] = useState<Product[] | null>(null);
  const [pageError, setPageError] = useState<string | null>(null);
  const [pageLoading, setPageLoading] = useState(true);

  const [items, setItems] = useState<OrderItemState[]>([createItem()]);
  const [deliverTo, setDeliverTo] = useState('');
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

  function addItem() {
    setItems(prev => [...prev, createItem()]);
  }

  function removeItem(id: string) {
    setItems(prev => prev.filter(it => it.id !== id));
  }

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
        showToast(`주문 ${i + 1}: 제품명을 선택해 주세요.`, false);
        return;
      }
      if (getWidth(item) === null) {
        showToast(`주문 ${i + 1}: 가로 값을 입력해 주세요.`, false);
        return;
      }
      if (getLength(item) === null) {
        showToast(`주문 ${i + 1}: 길이 값을 입력해 주세요.`, false);
        return;
      }
      const rolls = parseInt(item.rolls, 10);
      if (isNaN(rolls) || rolls <= 0) {
        showToast(`주문 ${i + 1}: 롤 수를 입력해 주세요.`, false);
        return;
      }
    }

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
          deliverTo: deliverTo.trim() || undefined,
        });
      });

      const results = await Promise.all(requests);
      const allOk = results.every(r => r.success);

      if (allOk) {
        showToast(`✓ ${results.length}건 주문이 완료되었습니다.`, true);
        setItems([createItem()]);
        setDeliverTo('');
      } else {
        const failCount = results.filter(r => !r.success).length;
        showToast(`${failCount}건 주문 처리 중 오류가 발생했습니다.`, false);
      }
    } catch {
      showToast('주문 처리 중 오류가 발생했습니다.', false);
    }
  }

  if (pageLoading) {
    return <div style={styles.loading}>불러오는 중...</div>;
  }

  if (pageError || !company) {
    return (
      <div style={styles.errorPage}>
        <div style={{ fontSize: 52 }}>⚠️</div>
        <h2 style={{ fontSize: 20, fontWeight: 700, color: '#1b5e20' }}>접근 불가</h2>
        <p style={{ color: '#555' }}>{pageError}</p>
      </div>
    );
  }

  const isSubmitting = status === 'loading';

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <h1 style={styles.headerTitle}>{company.companyName}</h1>
        <p style={styles.headerSub}>{company.address}</p>
      </div>

      <div style={styles.container}>
        <p style={styles.sectionTitle}>주문서</p>

        <div style={styles.itemsStack}>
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

        <button style={styles.addBtn} onClick={addItem} disabled={isSubmitting}>
          + 주문 항목 추가
        </button>

        <div style={styles.deliverCard}>
          <span style={styles.deliverLabel}>납품처</span>
          <span style={styles.deliverHint}>미입력 시 주문처({company.companyName})와 동일하게 처리됩니다</span>
          <input
            type="text"
            placeholder="납품처 입력 (선택)"
            value={deliverTo}
            onChange={e => setDeliverTo(e.target.value)}
            style={styles.deliverInput}
            disabled={isSubmitting}
          />
        </div>

        <button
          style={{ ...styles.submitBtn, ...(isSubmitting ? styles.submitBtnDisabled : {}) }}
          onClick={handleSubmit}
          disabled={isSubmitting}
        >
          {isSubmitting ? '주문 처리 중...' : '주문하기'}
        </button>
      </div>

      {(status === 'success' || status === 'error') && (
        <div style={{
          ...styles.toast,
          ...(status === 'success' ? styles.toastSuccess : styles.toastError),
        }}>
          {statusMessage}
        </div>
      )}
    </div>
  );
}
