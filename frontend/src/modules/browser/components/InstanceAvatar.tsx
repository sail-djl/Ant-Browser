import clsx from 'clsx'

import { getProfileIconComponent, normalizeProfileColor } from '../utils/profileVisual'

interface InstanceAvatarProps {
  name: string
  icon?: string
  color?: string
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

const SIZE_CLASS: Record<NonNullable<InstanceAvatarProps['size']>, string> = {
  sm: 'h-5 w-5 rounded-md text-[10px]',
  md: 'h-7 w-7 rounded-lg text-xs',
  lg: 'h-9 w-9 rounded-lg text-sm',
}

const ICON_SIZE_CLASS: Record<NonNullable<InstanceAvatarProps['size']>, string> = {
  sm: 'h-3 w-3',
  md: 'h-4 w-4',
  lg: 'h-5 w-5',
}

// 实例头像：自定义颜色底色 + 内置图标；未配置时默认主题色 + 名称首字母兜底
export function InstanceAvatar({ name, icon, color, size = 'md', className }: InstanceAvatarProps) {
  const validColor = normalizeProfileColor(color)
  const IconComponent = getProfileIconComponent(icon)
  const trimmedName = (name || '').trim()
  const initial = (trimmedName.charAt(0) || '?').toUpperCase()

  return (
    <span
      className={clsx(
        'inline-flex shrink-0 items-center justify-center font-semibold leading-none text-[var(--color-text-inverse)] select-none',
        !validColor && 'bg-[var(--color-accent)]',
        SIZE_CLASS[size],
        className,
      )}
      style={validColor ? { backgroundColor: validColor, color: '#ffffff' } : undefined}
      aria-hidden="true"
    >
      {IconComponent
        ? <IconComponent className={ICON_SIZE_CLASS[size]} strokeWidth={2.25} />
        : initial}
    </span>
  )
}
