import clsx from 'clsx'

import { InstanceAvatar } from './InstanceAvatar'
import { PROFILE_COLOR_PRESETS, PROFILE_ICON_OPTIONS, normalizeProfileColor } from '../utils/profileVisual'

interface IconColorPickerProps {
  name: string
  icon: string
  color: string
  onChange: (next: { icon: string; color: string }) => void
}

// 实例图标与颜色选择器：内置图标集 + 预设色板 + 自定义取色，附带实时预览
export function IconColorPicker({ name, icon, color, onChange }: IconColorPickerProps) {
  const activeIcon = (icon || '').trim().toLowerCase()
  const validColor = normalizeProfileColor(color)

  return (
    <div className="space-y-3 rounded-lg border border-[var(--color-border-default)] p-3">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <InstanceAvatar name={name} icon={icon} color={color} size="lg" />
          <span className="text-xs text-[var(--color-text-muted)]">头像预览</span>
        </div>
        <button
          type="button"
          className="rounded-md px-2 py-1 text-xs text-[var(--color-text-muted)] transition-colors hover:bg-[var(--color-bg-muted)] hover:text-[var(--color-text-primary)]"
          onClick={() => onChange({ icon: '', color: '' })}
        >
          恢复默认
        </button>
      </div>

      <div className="space-y-1.5">
        <div className="text-xs font-medium text-[var(--color-text-secondary)]">图标</div>
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            title="默认（首字母）"
            aria-label="默认（首字母）"
            onClick={() => onChange({ icon: '', color })}
            className={clsx(
              'flex h-7 w-7 items-center justify-center rounded-md border text-[11px] font-semibold transition-colors',
              activeIcon === ''
                ? 'border-[var(--color-accent)] bg-[var(--color-accent)]/10 text-[var(--color-accent)]'
                : 'border-[var(--color-border-default)] text-[var(--color-text-secondary)] hover:border-[var(--color-accent)]',
            )}
          >
            A
          </button>
          {PROFILE_ICON_OPTIONS.map((option) => {
            const selected = activeIcon === option.key
            return (
              <button
                key={option.key}
                type="button"
                title={option.label}
                aria-label={option.label}
                aria-pressed={selected}
                onClick={() => onChange({ icon: option.key, color })}
                className={clsx(
                  'flex h-7 w-7 items-center justify-center rounded-md border transition-colors',
                  selected
                    ? 'border-[var(--color-accent)] bg-[var(--color-accent)]/10 text-[var(--color-accent)]'
                    : 'border-[var(--color-border-default)] text-[var(--color-text-secondary)] hover:border-[var(--color-accent)] hover:text-[var(--color-text-primary)]',
                )}
              >
                <option.Icon className="h-4 w-4" />
              </button>
            )
          })}
        </div>
      </div>

      <div className="space-y-1.5">
        <div className="text-xs font-medium text-[var(--color-text-secondary)]">颜色</div>
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            title="默认颜色"
            aria-label="默认颜色"
            onClick={() => onChange({ icon, color: '' })}
            className={clsx(
              'flex h-7 items-center rounded-md border px-2 text-[11px] transition-colors',
              validColor === ''
                ? 'border-[var(--color-accent)] text-[var(--color-accent)]'
                : 'border-[var(--color-border-default)] text-[var(--color-text-secondary)] hover:border-[var(--color-accent)]',
            )}
          >
            默认
          </button>
          {PROFILE_COLOR_PRESETS.map(preset => {
            const selected = validColor === preset.value
            return (
              <button
                key={preset.value}
                type="button"
                title={`${preset.label} ${preset.value}`}
                aria-label={preset.label}
                aria-pressed={selected}
                onClick={() => onChange({ icon, color: preset.value })}
                className={clsx(
                  'h-7 w-7 rounded-md border-2 transition-transform hover:scale-105',
                  selected ? 'border-[var(--color-text-primary)]' : 'border-transparent',
                )}
                style={{ backgroundColor: preset.value }}
              />
            )
          })}
          <label
            className="relative inline-flex h-7 items-center gap-1.5 rounded-md border border-[var(--color-border-default)] px-2 text-[11px] text-[var(--color-text-secondary)] hover:border-[var(--color-accent)]"
            title="自定义颜色"
          >
            <input
              type="color"
              className="h-4 w-4 cursor-pointer border-0 bg-transparent p-0"
              value={validColor || '#3b82f6'}
              onChange={e => onChange({ icon, color: e.target.value })}
              aria-label="自定义颜色"
            />
            {validColor ? validColor.toUpperCase() : '自定义'}
          </label>
        </div>
      </div>
    </div>
  )
}
