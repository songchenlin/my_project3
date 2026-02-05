# TailwindCSS 配置文档

本文档详细说明 vvbin v2 项目中 TailwindCSS 的配置方式和使用方法。

## 📁 配置文件结构

### 1. 核心配置包

项目的 TailwindCSS 配置统一管理在 `internal/tailwind-config` 包中：

```
internal/tailwind-config/
├── src/
│   ├── index.ts              # TailwindCSS 主配置文件
│   ├── postcss.config.ts     # PostCSS 配置文件
│   └── plugins/
│       └── entry.ts          # 自定义插件
├── package.json
└── dist/                     # 编译后的文件
```

### 2. 应用层配置

各个应用（web-antd、web-ele、web-naive 等）通过引用核心配置：

```javascript
// apps/web-ele/tailwind.config.mjs
export { default } from '@vben/tailwind-config';
```

```javascript
// apps/web-ele/postcss.config.mjs
export { default } from '@vben/tailwind-config/postcss';
```

## 🔧 核心配置详解

### 1. TailwindCSS 主配置 (`internal/tailwind-config/src/index.ts`)

#### Content 配置

```typescript
content: [
  './index.html',
  ...tailwindPackages.map((item) =>
    path.join(item, 'src/**/*.{vue,js,ts,jsx,tsx,svelte,astro,html}'),
  ),
]
```

**说明**：
- 自动扫描所有包中的源文件
- 支持 Vue、TypeScript、JavaScript 等文件类型
- 确保 TailwindCSS 能正确识别使用的类名

#### 暗色模式

```typescript
darkMode: 'selector',
```

**说明**：
- 使用 `selector` 模式，通过 `.dark` 类切换暗色模式
- 在 HTML 根元素添加 `class="dark"` 即可启用暗色模式

#### 插件配置

```typescript
plugins: [
  animate,                    // tailwindcss-animate：动画插件
  typographyPlugin,           // @tailwindcss/typography：排版插件
  addDynamicIconSelectors(),  // @iconify/tailwind：图标插件
  enterAnimationPlugin,       // 自定义进入动画插件
]
```

**插件说明**：
- **animate**: 提供丰富的动画工具类
- **typography**: 用于文章和博客内容的样式
- **iconify**: 支持动态图标选择器
- **enterAnimationPlugin**: 自定义的进入动画效果

#### 主题扩展

##### 颜色系统

项目使用 CSS 变量定义颜色，支持主题切换：

```typescript
colors: {
  // Shadcn UI 颜色系统
  primary: {
    DEFAULT: 'hsl(var(--primary))',
    hover: 'hsl(var(--primary-600))',
    active: 'hsl(var(--primary-700))',
    // ... 更多变体
  },
  // 自定义颜色
  success: {
    DEFAULT: 'hsl(var(--success))',
    // ... 更多变体
  },
  // ... 更多颜色
}
```

**使用示例**：
```vue
<div class="bg-primary text-primary-foreground">
  主要按钮
</div>
```

##### 动画

```typescript
animation: {
  'accordion-down': 'accordion-down 0.2s ease-out',
  'accordion-up': 'accordion-up 0.2s ease-out',
  'collapsible-down': 'collapsible-down 0.2s ease-in-out',
  'collapsible-up': 'collapsible-up 0.2s ease-in-out',
  float: 'float 5s linear 0ms infinite',
}
```

**使用示例**：
```vue
<div class="animate-float">
  浮动动画
</div>
```

##### 圆角

```typescript
borderRadius: {
  lg: 'var(--radius)',
  md: 'calc(var(--radius) - 2px)',
  sm: 'calc(var(--radius) - 4px)',
  xl: 'calc(var(--radius) + 4px)',
}
```

**使用示例**：
```vue
<div class="rounded-lg">
  使用 CSS 变量的圆角
</div>
```

##### 阴影

```typescript
boxShadow: {
  float: `0 6px 16px 0 rgb(0 0 0 / 8%),
    0 3px 6px -4px rgb(0 0 0 / 12%),
    0 9px 28px 8px rgb(0 0 0 / 5%)`,
}
```

**使用示例**：
```vue
<div class="shadow-float">
  浮动阴影效果
</div>
```

### 2. PostCSS 配置 (`internal/tailwind-config/src/postcss.config.ts`)

```typescript
export default {
  plugins: {
    // 生产环境压缩 CSS
    ...(process.env.NODE_ENV === 'production' ? { cssnano: {} } : {}),
    
    // 自动添加浏览器前缀
    autoprefixer: {},
    
    // 修复 element-plus 和 ant-design-vue 的样式冲突
    'postcss-antd-fixes': { prefixes: ['ant', 'el'] },
    
    // 支持 @import
    'postcss-import': {},
    
    // 使用现代 CSS 特性
    'postcss-preset-env': {},
    
    // TailwindCSS 插件
    tailwindcss: { config },
    
    // 支持嵌套语法
    'tailwindcss/nesting': {},
  },
};
```

**重要说明**：
- `postcss-antd-fixes` 用于解决 Element Plus 和 Ant Design Vue 与 TailwindCSS 的样式冲突
- 通过 `prefixes: ['ant', 'el']` 为这些 UI 库的类名添加前缀保护

## 📝 如何在应用中使用

### 1. 创建 Tailwind 配置文件

在应用目录下创建 `tailwind.config.mjs`：

```javascript
// apps/web-ele/tailwind.config.mjs
export { default } from '@vben/tailwind-config';
```

### 2. 创建 PostCSS 配置文件

在应用目录下创建 `postcss.config.mjs`：

```javascript
// apps/web-ele/postcss.config.mjs
export { default } from '@vben/tailwind-config/postcss';
```

### 3. 在样式中引入 TailwindCSS

在应用的入口 CSS 文件中：

```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

或者在 Vue 组件中：

```vue
<style>
@tailwind base;
@tailwind components;
@tailwind utilities;
</style>
```

## 🎨 常用类名和用法

### 1. 响应式设计

```vue
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
  <!-- 移动端 1 列，平板 2 列，桌面 4 列 -->
</div>
```

### 2. 暗色模式

```vue
<div class="bg-white dark:bg-gray-800 text-gray-800 dark:text-white">
  <!-- 浅色模式白色背景，暗色模式灰色背景 -->
</div>
```

### 3. 颜色使用

```vue
<!-- 使用主题色 -->
<button class="bg-primary hover:bg-primary-hover active:bg-primary-active">
  按钮
</button>

<!-- 使用状态色 -->
<div class="bg-success text-success-foreground">
  成功消息
</div>
```

### 4. 动画

```vue
<div class="animate-float">
  浮动动画
</div>

<div class="transition-all duration-300 hover:scale-110">
  悬停放大
</div>
```

### 5. 阴影和圆角

```vue
<div class="rounded-lg shadow-md hover:shadow-lg transition-shadow">
  卡片
</div>
```

## 🔍 自定义配置

### 1. 扩展应用特定配置

如果需要为特定应用添加自定义配置，可以这样：

```javascript
// apps/web-ele/tailwind.config.mjs
import baseConfig from '@vben/tailwind-config';

export default {
  ...baseConfig,
  theme: {
    ...baseConfig.theme,
    extend: {
      ...baseConfig.theme.extend,
      // 添加自定义配置
      colors: {
        ...baseConfig.theme.extend.colors,
        'custom-blue': '#1e40af',
      },
    },
  },
};
```

### 2. 修改核心配置

如果需要修改全局配置，编辑 `internal/tailwind-config/src/index.ts`：

```typescript
// 添加自定义颜色
const customColors = {
  // ... 现有颜色
  brand: {
    DEFAULT: 'hsl(var(--brand))',
    light: 'hsl(var(--brand-light))',
    dark: 'hsl(var(--brand-dark))',
  },
};

// 在 theme.extend.colors 中添加
colors: {
  ...customColors,
  ...shadcnUiColors,
  brand: customColors.brand,
}
```

## ⚠️ 注意事项

### 1. 样式冲突

项目使用 `postcss-antd-fixes` 插件来解决 Element Plus 和 Ant Design Vue 的样式冲突。如果遇到样式问题：

1. 检查是否正确引入了 PostCSS 配置
2. 确保 UI 组件库的类名有正确的前缀（`ant-` 或 `el-`）

### 2. 内容扫描

TailwindCSS 只会扫描配置的 `content` 路径中的文件。如果新文件没有被扫描到：

1. 检查文件路径是否在 `content` 配置中
2. 确保文件扩展名被包含（`.vue`, `.ts`, `.js` 等）

### 3. 暗色模式

使用 `darkMode: 'selector'` 模式时：

- 需要在 HTML 根元素添加 `class="dark"` 来启用暗色模式
- 使用 `dark:` 前缀来定义暗色模式样式

```vue
<div class="bg-white dark:bg-gray-800">
  内容
</div>
```

### 4. CSS 变量

项目大量使用 CSS 变量来定义颜色，这样可以：

- 支持主题切换
- 保持颜色系统的一致性
- 方便动态修改主题

CSS 变量通常在全局样式文件中定义，例如：

```css
:root {
  --primary: 221.2 83.2% 53.3%;
  --primary-foreground: 210 40% 98%;
  /* ... 更多变量 */
}
```

## 📚 参考资源

- [TailwindCSS 官方文档](https://tailwindcss.com/docs)
- [WindiCSS 文档](https://windicss.org/)（语法兼容）
- [tailwindcss-animate 插件](https://github.com/jamiebuilds/tailwindcss-animate)
- [@tailwindcss/typography 插件](https://tailwindcss.com/docs/plugins/typography)
- [@iconify/tailwind 插件](https://iconify.design/docs/usage/css-framework/tailwind/)

## 🎯 最佳实践

1. **使用语义化类名**：优先使用主题颜色（`primary`、`success` 等）而不是具体颜色值
2. **响应式优先**：使用移动端优先的响应式设计
3. **暗色模式支持**：始终考虑暗色模式的样式
4. **使用过渡动画**：为交互元素添加过渡效果提升用户体验
5. **避免内联样式**：尽量使用 TailwindCSS 类名而不是内联样式

## 💡 示例代码

### 完整的卡片组件示例

```vue
<template>
  <div
    class="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-all duration-300"
  >
    <h2 class="text-2xl font-bold text-gray-800 dark:text-white mb-4">
      标题
    </h2>
    <p class="text-gray-600 dark:text-gray-400 mb-4">
      内容描述
    </p>
    <button
      class="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary-hover active:bg-primary-active transition-colors shadow-sm hover:shadow-md"
    >
      操作按钮
    </button>
  </div>
</template>
```

---

**TailwindCSS 配置已优化，可以直接使用！** 🎨

