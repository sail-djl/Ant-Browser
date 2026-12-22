import {
  Bookmark,
  Briefcase,
  Cloud,
  Cpu,
  Gamepad2,
  Globe,
  Heart,
  Layers,
  Mail,
  MessageSquare,
  Rocket,
  Shield,
  ShoppingCart,
  Star,
  User,
  Users,
} from 'lucide-react'

export type ProfileIconComponent = typeof Globe

export interface ProfileIconOption {
  key: string
  label: string
  Icon: ProfileIconComponent
}

// 实例自定义图标内置集合（key 持久化到后端 Profile.icon）
export const PROFILE_ICON_OPTIONS: ProfileIconOption[] = [
  { key: 'globe', label: '浏览器', Icon: Globe },
  { key: 'user', label: '个人', Icon: User },
  { key: 'users', label: '团队', Icon: Users },
  { key: 'cart', label: '购物', Icon: ShoppingCart },
  { key: 'briefcase', label: '工作', Icon: Briefcase },
  { key: 'shield', label: '安全', Icon: Shield },
  { key: 'gamepad', label: '游戏', Icon: Gamepad2 },
  { key: 'chat', label: '消息', Icon: MessageSquare },
  { key: 'mail', label: '邮箱', Icon: Mail },
  { key: 'cloud', label: '云端', Icon: Cloud },
  { key: 'cpu', label: '测试', Icon: Cpu },
  { key: 'star', label: '收藏', Icon: Star },
  { key: 'rocket', label: '发布', Icon: Rocket },
  { key: 'bookmark', label: '书签', Icon: Bookmark },
  { key: 'heart', label: '关注', Icon: Heart },
  { key: 'layers', label: '多开', Icon: Layers },
]

// 预设色板（自定义颜色也可通过取色器输入任意 hex）
export const PROFILE_COLOR_PRESETS: { value: string; label: string }[] = [
  { value: '#3b82f6', label: '蓝' },
  { value: '#06b6d4', label: '青' },
  { value: '#14b8a6', label: '蓝绿' },
  { value: '#22c55e', label: '绿' },
  { value: '#84cc16', label: '草绿' },
  { value: '#eab308', label: '黄' },
  { value: '#f59e0b', label: '琥珀' },
  { value: '#f97316', label: '橙' },
  { value: '#ef4444', label: '红' },
  { value: '#ec4899', label: '粉' },
  { value: '#8b5cf6', label: '紫' },
  { value: '#6366f1', label: '靛蓝' },
  { value: '#64748b', label: '灰' },
]

const HEX_COLOR_PATTERN = /^#[0-9a-fA-F]{6}$/

// 校验并归一化颜色值，仅接受 #RRGGBB，其余返回空串（使用默认主题色）
export function normalizeProfileColor(color?: string): string {
  const value = (color || '').trim()
  if (!value) return ''
  return HEX_COLOR_PATTERN.test(value) ? value.toLowerCase() : ''
}

// 按 key 查找内置图标组件
export function getProfileIconComponent(icon?: string): ProfileIconComponent | null {
  const key = (icon || '').trim().toLowerCase()
  if (!key) return null
  return PROFILE_ICON_OPTIONS.find(option => option.key === key)?.Icon || null
}

// 图标 key 对应的展示名称（用于详情页文本）
export function getProfileIconLabel(icon?: string): string {
  const key = (icon || '').trim().toLowerCase()
  if (!key) return '默认首字母'
  return PROFILE_ICON_OPTIONS.find(option => option.key === key)?.label || key
}
