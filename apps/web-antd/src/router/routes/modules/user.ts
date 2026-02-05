import type { RouteRecordRaw } from 'vue-router';

import { $t } from '#/locales';

/**
 * 用户管理路由模块
 * vvbin v2 风格：使用 import.meta.glob 自动加载
 */
const routes: RouteRecordRaw[] = [
  {
    meta: {
      icon: 'lucide:users',
      order: 2,
      title: $t('page.user.title'),
    },
    name: 'UserManagement',
    path: '/user',
    component: () => import('#/views/user/index.vue'),
  },
];

export default routes;

