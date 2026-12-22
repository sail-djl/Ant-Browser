// 生成实例窗口内置图标 PNG（白色描边、透明底、128x128），供后端 go:embed 使用。
// 图标数据直接取自 frontend/node_modules/lucide-react，保证与管理端 InstanceAvatar 一致。
// 依赖 @resvg/resvg-js（SVG 光栅化），解析路径：
//   1) 环境变量 ANT_ICON_GEN_MODULES
//   2) 仓库根 frontend/node_modules
//   3) C:/Users/jialo/tools/icon-gen/node_modules（本机生成目录）
// 用法：node tools/gen_instance_icons.mjs
import { createRequire } from 'node:module'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const outDir = path.join(repoRoot, 'backend', 'window_icons')
const lucideDir = path.join(repoRoot, 'frontend', 'node_modules', 'lucide-react', 'dist', 'esm', 'icons')

// key 与 frontend/src/modules/browser/utils/profileVisual.ts 的 PROFILE_ICON_OPTIONS 保持一致
const icons = {
  globe: 'globe',
  user: 'user',
  users: 'users',
  cart: 'shopping-cart',
  briefcase: 'briefcase',
  shield: 'shield',
  gamepad: 'gamepad-2',
  chat: 'message-square',
  mail: 'mail',
  cloud: 'cloud',
  cpu: 'cpu',
  star: 'star',
  rocket: 'rocket',
  bookmark: 'bookmark',
  heart: 'heart',
  layers: 'layers',
}

function resolveResvg() {
  const candidates = [
    process.env.ANT_ICON_GEN_MODULES,
    path.join(repoRoot, 'frontend', 'node_modules'),
    'C:/Users/jialo/tools/icon-gen/node_modules',
  ].filter(Boolean)
  for (const dir of candidates) {
    try {
      const require = createRequire(path.join(dir, 'noop.js'))
      return require('@resvg/resvg-js')
    } catch {
      // 尝试下一个候选目录
    }
  }
  throw new Error('未找到 @resvg/resvg-js，请先 npm install @resvg/resvg-js')
}

// 从 lucide 图标源码中截取 createLucideIcon("Name", [...]) 的数组字面量并求值
function extractIconNode(source) {
  const marker = 'createLucideIcon('
  const start = source.indexOf(marker)
  if (start < 0) throw new Error('未找到 createLucideIcon 调用')
  const arrayStart = source.indexOf('[', start + marker.length)
  if (arrayStart < 0) throw new Error('未找到 iconNode 数组')
  let depth = 0
  for (let i = arrayStart; i < source.length; i++) {
    if (source[i] === '[') depth++
    else if (source[i] === ']') {
      depth--
      if (depth === 0) {
        const literal = source.slice(arrayStart, i + 1)
        // 字面量仅含字符串与对象字面量，可安全求值
        return new Function(`return (${literal})`)()
      }
    }
  }
  throw new Error('iconNode 数组未闭合')
}

function toSvg(node) {
  const body = node
    .map(([tag, attrs]) => {
      const pairs = Object.entries(attrs)
        .filter(([name]) => name !== 'key')
        .map(([name, value]) => `${name}="${value}"`)
        .join(' ')
      return `<${tag} ${pairs}/>`
    })
    .join('')
  return `<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`
}

const { Resvg } = resolveResvg()
fs.mkdirSync(outDir, { recursive: true })
for (const [key, file] of Object.entries(icons)) {
  const source = fs.readFileSync(path.join(lucideDir, `${file}.js`), 'utf8')
  const svg = toSvg(extractIconNode(source))
  const png = new Resvg(svg, { fitTo: { mode: 'width', value: 128 } }).render().asPng()
  fs.writeFileSync(path.join(outDir, `${key}.png`), png)
  console.log(`ok ${key}.png (${png.length} bytes)`)
}
console.log(`done -> ${outDir}`)
