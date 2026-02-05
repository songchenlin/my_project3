<template>
  <div class="space-y-6 p-6">
    <!-- 页面标题和操作栏 -->
    <div class="flex items-center justify-between">
      <h1 class="text-3xl font-bold text-gray-800 dark:text-white">用户管理</h1>
      <button
        class="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors flex items-center space-x-2 shadow-md hover:shadow-lg"
      >
        <span class="text-xl">➕</span>
        <span>新增用户</span>
      </button>
    </div>

    <!-- 搜索和筛选卡片 -->
    <div class="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 border border-gray-200 dark:border-gray-700">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
        <input
          v-model="searchQuery"
          type="text"
          class="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white transition-all"
          placeholder="搜索用户名、邮箱..."
        />
        <select
          class="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white transition-all"
        >
          <option value="">全部状态</option>
          <option value="active">活跃</option>
          <option value="inactive">非活跃</option>
          <option value="banned">已禁用</option>
        </select>
        <select
          class="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white transition-all"
        >
          <option value="">全部角色</option>
          <option value="admin">管理员</option>
          <option value="user">普通用户</option>
        </select>
        <button
          class="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors shadow-md hover:shadow-lg"
        >
          搜索
        </button>
      </div>
    </div>

    <!-- 用户列表表格卡片 -->
    <div class="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden border border-gray-200 dark:border-gray-700">
      <div class="overflow-x-auto">
        <table class="w-full">
          <thead class="bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-700 dark:to-gray-800">
            <tr>
              <th class="text-left py-4 px-6 text-sm font-semibold text-gray-700 dark:text-gray-300">
                <input
                  type="checkbox"
                  class="rounded border-gray-300 dark:border-gray-600 w-4 h-4"
                />
              </th>
              <th class="text-left py-4 px-6 text-sm font-semibold text-gray-700 dark:text-gray-300">
                用户信息
              </th>
              <th class="text-left py-4 px-6 text-sm font-semibold text-gray-700 dark:text-gray-300">
                角色
              </th>
              <th class="text-left py-4 px-6 text-sm font-semibold text-gray-700 dark:text-gray-300">
                状态
              </th>
              <th class="text-left py-4 px-6 text-sm font-semibold text-gray-700 dark:text-gray-300">
                注册时间
              </th>
              <th class="text-left py-4 px-6 text-sm font-semibold text-gray-700 dark:text-gray-300">
                操作
              </th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="user in filteredUsers"
              :key="user.id"
              class="border-b border-gray-100 dark:border-gray-800 hover:bg-blue-50 dark:hover:bg-gray-700 transition-all duration-200"
            >
              <td class="py-4 px-6">
                <input
                  type="checkbox"
                  class="rounded border-gray-300 dark:border-gray-600 w-4 h-4"
                />
              </td>
              <td class="py-4 px-6">
                <div class="flex items-center space-x-4">
                  <div
                    class="w-12 h-12 rounded-full bg-gradient-to-br from-blue-400 via-purple-500 to-pink-500 flex items-center justify-center text-white font-bold text-lg shadow-lg"
                  >
                    {{ user.name.charAt(0) }}
                  </div>
                  <div>
                    <p class="font-semibold text-gray-800 dark:text-white text-base">
                      {{ user.name }}
                    </p>
                    <p class="text-sm text-gray-500 dark:text-gray-400 mt-1">{{ user.email }}</p>
                  </div>
                </div>
              </td>
              <td class="py-4 px-6">
                <span
                  class="px-4 py-1.5 rounded-full text-xs font-semibold shadow-sm"
                  :class="{
                    'bg-gradient-to-r from-purple-100 to-purple-200 text-purple-800 dark:from-purple-900 dark:to-purple-800 dark:text-purple-200':
                      user.role === '管理员',
                    'bg-gradient-to-r from-blue-100 to-blue-200 text-blue-800 dark:from-blue-900 dark:to-blue-800 dark:text-blue-200':
                      user.role === '普通用户',
                  }"
                >
                  {{ user.role }}
                </span>
              </td>
              <td class="py-4 px-6">
                <span
                  class="px-4 py-1.5 rounded-full text-xs font-semibold shadow-sm"
                  :class="{
                    'bg-gradient-to-r from-green-100 to-green-200 text-green-800 dark:from-green-900 dark:to-green-800 dark:text-green-200':
                      user.status === '活跃',
                    'bg-gradient-to-r from-gray-100 to-gray-200 text-gray-800 dark:from-gray-700 dark:to-gray-600 dark:text-gray-200':
                      user.status === '非活跃',
                    'bg-gradient-to-r from-red-100 to-red-200 text-red-800 dark:from-red-900 dark:to-red-800 dark:text-red-200':
                      user.status === '已禁用',
                  }"
                >
                  {{ user.status }}
                </span>
              </td>
              <td class="py-4 px-6 text-gray-600 dark:text-gray-400 font-medium">
                {{ user.registerTime }}
              </td>
              <td class="py-4 px-6">
                <div class="flex items-center space-x-3">
                  <button
                    class="px-4 py-1.5 text-sm text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900 rounded-lg transition-all duration-200 font-medium hover:shadow-md"
                  >
                    编辑
                  </button>
                  <button
                    class="px-4 py-1.5 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-900 rounded-lg transition-all duration-200 font-medium hover:shadow-md"
                  >
                    删除
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- 分页 -->
      <div
        class="flex items-center justify-between px-6 py-5 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900"
      >
        <div class="text-sm text-gray-600 dark:text-gray-400 font-medium">
          显示 <span class="font-bold text-gray-800 dark:text-white">1-10</span> 条，共
          <span class="font-bold text-gray-800 dark:text-white">{{ users.length }}</span> 条
        </div>
        <div class="flex items-center space-x-2">
          <button
            class="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-all duration-200 font-medium shadow-sm hover:shadow-md"
          >
            上一页
          </button>
          <button
            class="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-all duration-200 font-medium shadow-md hover:shadow-lg"
          >
            1
          </button>
          <button
            class="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-all duration-200 font-medium shadow-sm hover:shadow-md"
          >
            2
          </button>
          <button
            class="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-all duration-200 font-medium shadow-sm hover:shadow-md"
          >
            下一页
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';

const searchQuery = ref('');

const users = ref([
  {
    id: 1,
    name: '张三',
    email: 'zhangsan@example.com',
    role: '管理员',
    status: '活跃',
    registerTime: '2024-01-15',
  },
  {
    id: 2,
    name: '李四',
    email: 'lisi@example.com',
    role: '普通用户',
    status: '活跃',
    registerTime: '2024-02-20',
  },
  {
    id: 3,
    name: '王五',
    email: 'wangwu@example.com',
    role: '普通用户',
    status: '非活跃',
    registerTime: '2024-03-10',
  },
  {
    id: 4,
    name: '赵六',
    email: 'zhaoliu@example.com',
    role: '普通用户',
    status: '已禁用',
    registerTime: '2024-01-05',
  },
  {
    id: 5,
    name: '钱七',
    email: 'qianqi@example.com',
    role: '管理员',
    status: '活跃',
    registerTime: '2024-02-28',
  },
]);

const filteredUsers = computed(() => {
  if (!searchQuery.value) {
    return users.value;
  }
  const query = searchQuery.value.toLowerCase();
  return users.value.filter(
    (user) =>
      user.name.toLowerCase().includes(query) || user.email.toLowerCase().includes(query)
  );
});
</script>

<style scoped>
/* 使用 WindiCSS/TailwindCSS 的动画和过渡效果 */
</style>

