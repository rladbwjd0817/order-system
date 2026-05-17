interface SizeSelectorProps {
  label: string;
  unit: string;
  presets: readonly number[];
  type: 'preset' | 'custom';
  preset: string;
  custom: string;
  onTypeChange: (t: 'preset' | 'custom') => void;
  onPresetChange: (v: string) => void;
  onCustomChange: (v: string) => void;
  disabled?: boolean;
}

export default function SizeSelector({
  label, unit, presets, type, preset, custom,
  onTypeChange, onPresetChange, onCustomChange, disabled,
}: SizeSelectorProps) {
  return (
    <div className="field">
      <span className="field__label">
        {label}
        <span className="field__unit">({unit})</span>
      </span>

      <div className="chips">
        {presets.map(p => {
          const val = String(p);
          const isActive = type === 'preset' && preset === val;
          return (
            <label
              key={val}
              className={`chip${isActive ? ' chip--active' : ''}`}
            >
              <input
                type="radio"
                disabled={disabled}
                checked={isActive}
                onChange={() => { onTypeChange('preset'); onPresetChange(val); }}
              />
              {p.toLocaleString()}
            </label>
          );
        })}
        <label className={`chip${type === 'custom' ? ' chip--active' : ''}`}>
          <input
            type="radio"
            disabled={disabled}
            checked={type === 'custom'}
            onChange={() => onTypeChange('custom')}
          />
          직접입력
        </label>
      </div>

      {type === 'custom' && (
        <div className="field__custom input-with-suffix">
          <input
            type="number"
            min={1}
            placeholder={`${label} 값 입력`}
            value={custom}
            onChange={e => onCustomChange(e.target.value)}
            className="input input--sm"
            disabled={disabled}
          />
          <span className="input-with-suffix__suffix">{unit}</span>
        </div>
      )}
    </div>
  );
}
