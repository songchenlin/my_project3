import type { RouteRecordRaw } from 'vue-router';

import { $t } from '#/locales';

/**
 * 产品管理路由模块
 * vvbin v2 风格：使用 import.meta.glob 自动加载
 */
const routes: RouteRecordRaw[] = [
  {
    meta: {
      icon: 'lucide:package',
      order: 3,
      title: $t('page.product.title'),
    },
    name: 'ProductManagement',
    path: '/product',
    component: () => import('#/views/product/index.vue'),
  },
];

export default routes;

