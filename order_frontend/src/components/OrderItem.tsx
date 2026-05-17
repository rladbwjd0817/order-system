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
    <section className="item-card">
      <header className="item-card__header">
        <div className="item-card__index">
          <span className="item-card__badge">{index + 1}</span>
          주문 항목
        </div>
        {canRemove && (
          <button
            type="button"
            className="item-card__remove"
            onClick={onRemove}
            disabled={disabled}
          >
            삭제
          </button>
        )}
      </header>

      {/* 제품명 */}
      <div className="field">
        <span className="field__label">제품명</span>
        <div className="chips">
          {favoriteProducts.map(p => {
            const isActive = !item.useOther && item.favoriteCode === p.productCode;
            return (
              <label
                key={p.productCode}
                className={`chip${isActive ? ' chip--active' : ''}`}
              >
                <input
                  type="radio"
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
            className={`chip chip--other${item.useOther ? ' chip--active' : ''}`}
            onClick={handleUseOther}
            disabled={disabled}
          >
            + 다른 제품
          </button>
        </div>

        {item.useOther && (
          <div className="field__custom">
            <select
              className="select"
              value={item.otherCode}
              onChange={e => onChange({ otherCode: e.target.value })}
              disabled={disabled}
            >
              <option value="">제품을 선택해 주세요</option>
              {allProducts === null && <option disabled>불러오는 중...</option>}
              {allProducts?.map(p => (
                <option key={p.productCode} value={p.productCode}>
                  {p.displayName}
                </option>
              ))}
            </select>
          </div>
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
      <div className="field">
        <span className="field__label">롤 수</span>
        <div className="input-with-suffix">
          <input
            type="number"
            min={1}
            placeholder="수량"
            value={item.rolls}
            onChange={e => onChange({ rolls: e.target.value })}
            className="input input--rolls"
            disabled={disabled}
          />
          <span className="input-with-suffix__suffix">롤</span>
        </div>
      </div>
    </section>
  );
}
