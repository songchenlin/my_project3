<template>
  <div class="space-y-6 p-6">
    <!-- 页面标题和操作栏 -->
    <div class="flex items-center justify-between">
      <h1 class="text-3xl font-bold text-gray-800 dark:text-white">用户管理</h1>
      <button
        class="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors flex items-center space-x-2"
      >
        <span class="text-xl">➕</span>
        <span>新增用户</span>
      </button>
    </div>

    <!-- 搜索和筛选 -->
    <div class="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
        <input
          v-model="searchQuery"
          type="text"
          class="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
          placeholder="搜索用户名、邮箱..."
        />
        <select
          class="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
        >
          <option value="">全部状态</option>
          <option value="active">活跃</option>
          <option value="inactive">非活跃</option>
          <option value="banned">已禁用</option>
        </select>
        <select
          class="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
        >
          <option value="">全部角色</option>
          <option value="admin">管理员</option>
          <option value="user">普通用户</option>
        </select>
        <button
          class="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors"
        >
          搜索
        </button>
      </div>
    </div>

    <!-- 用户列表表格 -->
    <div class="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full">
          <thead class="bg-gray-50 dark:bg-gray-700">
            <tr>
              <th class="text-left py-3 px-4 text-sm font-medium text-gray-700 dark:text-gray-300">
                <input
                  type="checkbox"
                  class="rounded border-gray-300 dark:border-gray-600"
                />
              </th>
              <th class="text-left py-3 px-4 text-sm font-medium text-gray-700 dark:text-gray-300">
                用户信息
              </th>
              <th class="text-left py-3 px-4 text-sm font-medium text-gray-700 dark:text-gray-300">
                角色
              </th>
              <th class="text-left py-3 px-4 text-sm font-medium text-gray-700 dark:text-gray-300">
                状态
              </th>
              <th class="text-left py-3 px-4 text-sm font-medium text-gray-700 dark:text-gray-300">
                注册时间
              </th>
              <th class="text-left py-3 px-4 text-sm font-medium text-gray-700 dark:text-gray-300">
                操作
              </th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="user in filteredUsers"
              :key="user.id"
              class="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
            >
              <td class="py-3 px-4">
                <input
                  type="checkbox"
                  class="rounded border-gray-300 dark:border-gray-600"
                />
              </td>
              <td class="py-3 px-4">
                <div class="flex items-center space-x-3">
                  <div
                    class="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white font-semibold"
                  >
                    {{ user.name.charAt(0) }}
                  </div>
                  <div>
                    <p class="font-medium text-gray-800 dark:text-white">{{ user.name }}</p>
                    <p class="text-sm text-gray-500 dark:text-gray-400">{{ user.email }}</p>
                  </div>
                </div>
              </td>
              <td class="py-3 px-4">
                <span
                  class="px-3 py-1 rounded-full text-xs font-medium"
                  :class="{
                    'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200':
                      user.role === '管理员',
                    'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200':
                      user.role === '普通用户',
                  }"
                >
                  {{ user.role }}
                </span>
              </td>
              <td class="py-3 px-4">
                <span
                  class="px-3 py-1 rounded-full text-xs font-medium"
                  :class="{
                    'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200':
                      user.status === '活跃',
                    'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200':
                      user.status === '非活跃',
                    'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200':
                      user.status === '已禁用',
                  }"
                >
                  {{ user.status }}
                </span>
              </td>
              <td class="py-3 px-4 text-gray-600 dark:text-gray-400">
                {{ user.registerTime }}
              </td>
              <td class="py-3 px-4">
                <div class="flex items-center space-x-2">
                  <button
                    class="px-3 py-1 text-sm text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900 rounded transition-colors"
                  >
                    编辑
                  </button>
                  <button
                    class="px-3 py-1 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-900 rounded transition-colors"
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
        class="flex items-center justify-between px-4 py-4 border-t border-gray-200 dark:border-gray-700"
      >
        <div class="text-sm text-gray-600 dark:text-gray-400">
          显示 1-10 条，共 {{ users.length }} 条
        </div>
        <div class="flex items-center space-x-2">
          <button
            class="px-3 py-1 border border-gray-300 dark:border-gray-600 rounded hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
          >
            上一页
          </button>
          <button
            class="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
          >
            1
          </button>
          <button
            class="px-3 py-1 border border-gray-300 dark:border-gray-600 rounded hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
          >
            2
          </button>
          <button
            class="px-3 py-1 border border-gray-300 dark:border-gray-600 rounded hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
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

