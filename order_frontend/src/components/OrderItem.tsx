import type { CSSProperties } from 'react';
import type { FavoriteProduct, Product, OrderItemState } from '../types';
import { WIDTH_PRESETS, LENGTH_PRESETS } from '../constants';
import SizeSelector from './SizeSelector';

interface OrderItemProps {
  index: number;
  item: OrderItemState;
  favoriteProducts: FavoriteProduct[];
  allProducts: Product[] | null;
  onLoadAllProducts: () => void;
  onRemove: () => void;
  onChange: (patch: Partial<OrderItemState>) => void;
  canRemove: boolean;
  disabled: boolean;
}

const styles: Record<string, CSSProperties> = {
  card: {
    background: '#fff',
    border: '1.5px solid #c8e6c9',
    borderRadius: 12,
    padding: '20px 24px',
    display: 'flex',
    flexDirection: 'column',
    gap: 20,
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  itemTitle: { fontSize: 16, fontWeight: 700, color: '#1b5e20' },
  removeBtn: {
    background: 'none',
    border: '1.5px solid #ef9a9a',
    borderRadius: 6,
    color: '#c62828',
    padding: '4px 10px',
    fontSize: 13,
    cursor: 'pointer',
    transition: 'all 0.15s',
  },
  fieldGroup: { display: 'flex', flexDirection: 'column', gap: 8 },
  fieldLabel: { fontSize: 14, fontWeight: 600, color: '#1b5e20' },
  radioGroup: { display: 'flex', flexWrap: 'wrap', gap: 8 },
  radioLabel: {
    display: 'flex',
    alignItems: 'center',
    gap: 4,
    padding: '6px 12px',
    borderRadius: 20,
    border: '1.5px solid #c8e6c9',
    cursor: 'pointer',
    fontSize: 14,
    transition: 'all 0.15s',
    userSelect: 'none',
  },
  radioLabelActive: {
    backgroundColor: '#2e7d32',
    borderColor: '#2e7d32',
    color: '#fff',
  },
  radio: { display: 'none' },
  otherBtn: {
    padding: '6px 14px',
    borderRadius: 20,
    border: '1.5px dashed #81c784',
    background: 'none',
    color: '#2e7d32',
    fontSize: 13,
    cursor: 'pointer',
    transition: 'all 0.15s',
  },
  otherBtnActive: {
    background: '#e8f5e9',
    borderColor: '#2e7d32',
  },
  select: {
    marginTop: 8,
    padding: '9px 12px',
    border: '1.5px solid #a5d6a7',
    borderRadius: 8,
    fontSize: 14,
    color: '#1b5e20',
    background: '#fff',
    outline: 'none',
    width: '100%',
    maxWidth: 300,
  },
  rollsInput: {
    padding: '9px 12px',
    border: '1.5px solid #a5d6a7',
    borderRadius: 8,
    fontSize: 14,
    width: 100,
    outline: 'none',
    color: '#1b5e20',
  },
  divider: { borderTop: '1px solid #e8f5e9', margin: '0 -24px' },
};

export default function OrderItem({
  index, item, favoriteProducts, allProducts, onLoadAllProducts,
  onRemove, onChange, canRemove, disabled,
}: OrderItemProps) {
  function handleUseOther() {
    onChange({ useOther: true, favoriteCode: '' });
    if (!allProducts) onLoadAllProducts();
  }

  function handleFavoriteSelect(code: string) {
    onChange({ useOther: false, favoriteCode: code, otherCode: '' });
  }

  return (
    <div style={styles.card}>
      <div style={styles.header}>
        <span style={styles.itemTitle}>주문 {index + 1}</span>
        {canRemove && (
          <button style={styles.removeBtn} onClick={onRemove} disabled={disabled}>
            삭제
          </button>
        )}
      </div>

      <hr style={styles.divider} />

      {/* 제품명 */}
      <div style={styles.fieldGroup}>
        <span style={styles.fieldLabel}>제품명</span>
        <div style={styles.radioGroup}>
          {favoriteProducts.map(p => {
            const isActive = !item.useOther && item.favoriteCode === p.productCode;
            return (
              <label
                key={p.productCode}
                style={{ ...styles.radioLabel, ...(isActive ? styles.radioLabelActive : {}) }}
              >
                <input
                  type="radio"
                  style={styles.radio}
                  name={`product-${item.id}`}
                  disabled={disabled}
                  checked={isActive}
                  onChange={() => handleFavoriteSelect(p.productCode)}
                />
                {p.displayName}
              </label>
            );
          })}
          <button
            type="button"
            style={{ ...styles.otherBtn, ...(item.useOther ? styles.otherBtnActive : {}) }}
            onClick={handleUseOther}
            disabled={disabled}
          >
            다른 제품 주문하기
          </button>
        </div>
        {item.useOther && (
          <select
            style={styles.select}
            value={item.otherCode}
            onChange={e => onChange({ otherCode: e.target.value })}
            disabled={disabled}
          >
            <option value="">제품 선택</option>
            {allProducts === null && <option disabled>불러오는 중...</option>}
            {allProducts?.map(p => (
              <option key={p.productCode} value={p.productCode}>
                {p.displayName}
              </option>
            ))}
          </select>
        )}
      </div>

      {/* 가로 */}
      <SizeSelector
        label="가로"
        unit="mm"
        presets={WIDTH_PRESETS}
        type={item.widthType}
        preset={item.widthPreset}
        custom={item.widthCustom}
        onTypeChange={t => onChange({ widthType: t, widthPreset: '', widthCustom: '' })}
        onPresetChange={v => onChange({ widthPreset: v })}
        onCustomChange={v => onChange({ widthCustom: v })}
        disabled={disabled}
      />

      {/* 길이 */}
      <SizeSelector
        label="길이"
        unit="mm"
        presets={LENGTH_PRESETS}
        type={item.lengthType}
        preset={item.lengthPreset}
        custom={item.lengthCustom}
        onTypeChange={t => onChange({ lengthType: t, lengthPreset: '', lengthCustom: '' })}
        onPresetChange={v => onChange({ lengthPreset: v })}
        onCustomChange={v => onChange({ lengthCustom: v })}
        disabled={disabled}
      />

      {/* 롤 수 */}
      <div style={styles.fieldGroup}>
        <span style={styles.fieldLabel}>롤 수</span>
        <input
          type="number"
          min={1}
          placeholder="수량 입력"
          value={item.rolls}
          onChange={e => onChange({ rolls: e.target.value })}
          style={styles.rollsInput}
          disabled={disabled}
        />
      </div>
    </div>
  );
}
