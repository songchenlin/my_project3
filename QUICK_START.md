# 快速开始指南

## ✅ 已完成的功能

### 一、代码部分 - vvbin v2 后台系统

#### 1. 路由配置（vvbin v2 风格）

✅ **用户管理路由模块** (`apps/web-antd/src/router/routes/modules/user.ts`)
- 使用 `import.meta.glob` 自动加载
- 配置了路由元信息（图标、排序、标题）
- 支持国际化

✅ **产品管理路由模块** (`apps/web-antd/src/router/routes/modules/product.ts`)
- 使用 `import.meta.glob` 自动加载
- 配置了路由元信息
- 支持国际化

#### 2. 菜单配置

菜单会自动从路由配置生成，无需额外配置。系统会根据路由的 `meta` 信息自动生成菜单项。

#### 3. 页面组件（使用 TailwindCSS，兼容 WindiCSS 语法）

✅ **用户管理页面** (`apps/web-antd/src/views/user/index.vue`)
- 用户列表展示
- 搜索和筛选功能
- 用户状态管理
- 分页功能
- 响应式设计
- 暗色模式支持

✅ **产品管理页面** (`apps/web-antd/src/views/product/index.vue`)
- 产品统计卡片
- 产品列表展示
- 搜索和筛选功能
- 库存状态显示
- 分页功能
- 响应式设计
- 暗色模式支持

#### 4. 国际化支持

✅ 添加了中英文国际化文本：
- `apps/web-antd/src/locales/langs/zh-CN/page.json`
- `apps/web-antd/src/locales/langs/en-US/page.json`

## 📁 新增文件结构

```
my-admin-project/
├── apps/web-antd/
│   ├── src/
│   │   ├── router/routes/modules/
│   │   │   ├── user.ts          # ✨ 新增：用户管理路由
│   │   │   └── product.ts       # ✨ 新增：产品管理路由
│   │   ├── views/
│   │   │   ├── user/
│   │   │   │   └── index.vue    # ✨ 新增：用户管理页面
│   │   │   └── product/
│   │   │       └── index.vue    # ✨ 新增：产品管理页面
│   │   └── locales/langs/
│   │       ├── zh-CN/page.json  # ✨ 更新：添加中文本地化
│   │       └── en-US/page.json  # ✨ 更新：添加英文本地化
├── GIT_WORKFLOW.md              # ✨ 新增：Git 工作流指南
└── QUICK_START.md               # ✨ 新增：本文件
```

## 🚀 如何运行

### 1. 安装依赖（如果还没有）

```bash
cd my-admin-project
pnpm install
```

### 2. 启动开发服务器

```bash
# 启动 web-antd 应用
pnpm dev

# 或者直接启动 web-antd
pnpm -F @vben/web-antd run dev
```

### 3. 访问应用

打开浏览器访问开发服务器地址（通常是 `http://localhost:5173`）

### 4. 查看新功能

登录后，在侧边栏菜单中可以看到：
- 📊 概览（原有）
- 👥 用户管理（新增）
- 📦 产品管理（新增）

## 🎨 样式说明

所有页面都使用 **TailwindCSS** 编写样式，语法与 **WindiCSS** 完全兼容。

### 样式特性

- ✅ 响应式设计（支持移动端）
- ✅ 暗色模式支持
- ✅ 现代化 UI 设计
- ✅ 流畅的过渡动画
- ✅ 统一的颜色系统

### 常用类名示例

```vue
<!-- 卡片 -->
<div class="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">

<!-- 按钮 -->
<button class="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600">

<!-- 输入框 -->
<input class="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md">
```

## 📝 如何添加新路由模块

### 步骤 1: 创建路由模块文件

在 `apps/web-antd/src/router/routes/modules/` 目录下创建新文件，例如 `order.ts`：

```typescript
import type { RouteRecordRaw } from 'vue-router';
import { $t } from '#/locales';

const routes: RouteRecordRaw[] = [
  {
    meta: {
      icon: 'lucide:shopping-cart',
      order: 4,
      title: $t('page.order.title'),
    },
    name: 'OrderManagement',
    path: '/order',
    component: () => import('#/views/order/index.vue'),
  },
];

export default routes;
```

### 步骤 2: 创建页面组件

在 `apps/web-antd/src/views/` 目录下创建对应的页面组件：

```vue
<template>
  <div class="space-y-6 p-6">
    <h1 class="text-3xl font-bold text-gray-800 dark:text-white">订单管理</h1>
    <!-- 你的页面内容 -->
  </div>
</template>

<script setup lang="ts">
// 页面逻辑
</script>
```

### 步骤 3: 添加国际化文本

在 `apps/web-antd/src/locales/langs/zh-CN/page.json` 和 `en-US/page.json` 中添加：

```json
{
  "order": {
    "title": "订单管理"
  }
}
```

### 步骤 4: 完成！

系统会自动：
- ✅ 加载路由模块
- ✅ 生成路由配置
- ✅ 生成菜单项
- ✅ 显示在侧边栏

**无需手动引入或注册！**

## 🔧 Git 工作流

### 快速开始 Git 工作流

1. **创建功能分支**:
   ```bash
   git checkout -b feature/user-and-product-management
   ```

2. **提交更改**:
   ```bash
   git add .
   git commit -m "feat: 添加用户管理和产品管理功能"
   ```

3. **推送分支**:
   ```bash
   git push -u origin feature/user-and-product-management
   ```

4. **在 GitHub 创建 PR**:
   - 访问 GitHub 仓库
   - 点击 "Compare & pull request"
   - 填写 PR 信息
   - 提交 PR

详细说明请查看 `GIT_WORKFLOW.md` 文件。

## 📚 参考文档

- [vvbin v2 官方文档](https://doc.vvbin.cn/)
- [Vue Router 文档](https://router.vuejs.org/zh/)
- [TailwindCSS 文档](https://tailwindcss.com/)
- [WindiCSS 文档](https://windicss.org/)（语法兼容）

## 🎯 下一步

1. **运行项目**: `pnpm dev`
2. **查看效果**: 访问开发服务器
3. **添加更多功能**: 按照上述步骤添加新路由模块
4. **提交代码**: 使用 Git 工作流提交和创建 PR

---

**项目已按照 vvbin v2 风格配置，可以直接使用！** 🎉

