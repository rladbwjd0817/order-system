import type { CSSProperties } from 'react';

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

const styles: Record<string, CSSProperties> = {
  row: { display: 'flex', flexDirection: 'column', gap: 8 },
  label: { fontSize: 14, fontWeight: 600, color: '#1b5e20' },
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
  customInput: {
    marginTop: 6,
    padding: '8px 12px',
    border: '1.5px solid #a5d6a7',
    borderRadius: 8,
    fontSize: 14,
    width: 140,
    outline: 'none',
    color: '#1b5e20',
  },
};

export default function SizeSelector({
  label, unit, presets, type, preset, custom,
  onTypeChange, onPresetChange, onCustomChange, disabled,
}: SizeSelectorProps) {
  return (
    <div style={styles.row}>
      <span style={styles.label}>
        {label} <span style={{ fontWeight: 400, color: '#555' }}>({unit})</span>
      </span>
      <div style={styles.radioGroup}>
        {presets.map(p => {
          const val = String(p);
          const isActive = type === 'preset' && preset === val;
          return (
            <label
              key={val}
              style={{ ...styles.radioLabel, ...(isActive ? styles.radioLabelActive : {}) }}
            >
              <input
                type="radio"
                style={styles.radio}
                disabled={disabled}
                checked={isActive}
                onChange={() => { onTypeChange('preset'); onPresetChange(val); }}
              />
              {p.toLocaleString()}
            </label>
          );
        })}
        <label style={{ ...styles.radioLabel, ...(type === 'custom' ? styles.radioLabelActive : {}) }}>
          <input
            type="radio"
            style={styles.radio}
            disabled={disabled}
            checked={type === 'custom'}
            onChange={() => onTypeChange('custom')}
          />
          직접입력
        </label>
      </div>
      {type === 'custom' && (
        <input
          type="number"
          min={1}
          placeholder={`${label} 입력`}
          value={custom}
          onChange={e => onCustomChange(e.target.value)}
          style={styles.customInput}
          disabled={disabled}
        />
      )}
    </div>
  );
}
