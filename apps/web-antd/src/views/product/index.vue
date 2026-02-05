<template>
  <div class="space-y-6 p-6">
    <!-- 页面标题和操作栏 -->
    <div class="flex items-center justify-between">
      <h1 class="text-3xl font-bold text-gray-800 dark:text-white">产品管理</h1>
      <button
        class="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors flex items-center space-x-2"
      >
        <span class="text-xl">➕</span>
        <span>新增产品</span>
      </button>
    </div>

    <!-- 统计卡片 -->
    <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
      <div
        v-for="stat in stats"
        :key="stat.title"
        class="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
      >
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm font-medium text-gray-600 dark:text-gray-400">{{ stat.title }}</p>
            <p class="text-3xl font-bold text-gray-800 dark:text-white mt-2">{{ stat.value }}</p>
            <p
              class="text-sm mt-2"
              :class="stat.change > 0 ? 'text-green-600' : 'text-red-600'"
            >
              {{ stat.change > 0 ? '↑' : '↓' }} {{ Math.abs(stat.change) }}% 较上月
            </p>
          </div>
          <div class="text-4xl">{{ stat.icon }}</div>
        </div>
      </div>
    </div>

    <!-- 搜索和筛选 -->
    <div class="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
        <input
          v-model="searchQuery"
          type="text"
          class="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
          placeholder="搜索产品名称、SKU..."
        />
        <select
          class="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
        >
          <option value="">全部分类</option>
          <option value="electronics">电子产品</option>
          <option value="clothing">服装</option>
          <option value="food">食品</option>
        </select>
        <select
          class="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
        >
          <option value="">全部状态</option>
          <option value="active">在售</option>
          <option value="out_of_stock">缺货</option>
          <option value="discontinued">已下架</option>
        </select>
        <button
          class="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors"
        >
          搜索
        </button>
      </div>
    </div>

    <!-- 产品列表 -->
    <div class="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full">
          <thead class="bg-gray-50 dark:bg-gray-700">
            <tr>
              <th class="text-left py-3 px-4 text-sm font-medium text-gray-700 dark:text-gray-300">
                产品信息
              </th>
              <th class="text-left py-3 px-4 text-sm font-medium text-gray-700 dark:text-gray-300">
                分类
              </th>
              <th class="text-left py-3 px-4 text-sm font-medium text-gray-700 dark:text-gray-300">
                价格
              </th>
              <th class="text-left py-3 px-4 text-sm font-medium text-gray-700 dark:text-gray-300">
                库存
              </th>
              <th class="text-left py-3 px-4 text-sm font-medium text-gray-700 dark:text-gray-300">
                状态
              </th>
              <th class="text-left py-3 px-4 text-sm font-medium text-gray-700 dark:text-gray-300">
                操作
              </th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="product in filteredProducts"
              :key="product.id"
              class="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
            >
              <td class="py-3 px-4">
                <div class="flex items-center space-x-3">
                  <div
                    class="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white font-bold text-lg"
                  >
                    {{ product.name.charAt(0) }}
                  </div>
                  <div>
                    <p class="font-medium text-gray-800 dark:text-white">{{ product.name }}</p>
                    <p class="text-sm text-gray-500 dark:text-gray-400">SKU: {{ product.sku }}</p>
                  </div>
                </div>
              </td>
              <td class="py-3 px-4">
                <span
                  class="px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
                >
                  {{ product.category }}
                </span>
              </td>
              <td class="py-3 px-4">
                <span class="font-semibold text-gray-800 dark:text-white">
                  ¥{{ product.price }}
                </span>
              </td>
              <td class="py-3 px-4">
                <span
                  class="font-medium"
                  :class="{
                    'text-green-600 dark:text-green-400': product.stock > 50,
                    'text-yellow-600 dark:text-yellow-400':
                      product.stock > 10 && product.stock <= 50,
                    'text-red-600 dark:text-red-400': product.stock <= 10,
                  }"
                >
                  {{ product.stock }}
                </span>
              </td>
              <td class="py-3 px-4">
                <span
                  class="px-3 py-1 rounded-full text-xs font-medium"
                  :class="{
                    'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200':
                      product.status === '在售',
                    'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200':
                      product.status === '缺货',
                    'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200':
                      product.status === '已下架',
                  }"
                >
                  {{ product.status }}
                </span>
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
          显示 1-10 条，共 {{ products.length }} 条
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

const stats = ref([
  {
    title: '总产品数',
    value: '1,234',
    change: 12.5,
    icon: '📦',
  },
  {
    title: '在售产品',
    value: '987',
    change: 8.3,
    icon: '✅',
  },
  {
    title: '总库存',
    value: '45,678',
    change: -2.1,
    icon: '📊',
  },
  {
    title: '缺货产品',
    value: '23',
    change: 15.7,
    icon: '⚠️',
  },
]);

const products = ref([
  {
    id: 1,
    name: 'iPhone 15 Pro',
    sku: 'IPH15P-001',
    category: '电子产品',
    price: 7999,
    stock: 45,
    status: '在售',
  },
  {
    id: 2,
    name: 'MacBook Pro',
    sku: 'MBP-001',
    category: '电子产品',
    price: 12999,
    stock: 12,
    status: '在售',
  },
  {
    id: 3,
    name: 'AirPods Pro',
    sku: 'APP-001',
    category: '电子产品',
    price: 1899,
    stock: 0,
    status: '缺货',
  },
  {
    id: 4,
    name: 'T恤',
    sku: 'TSH-001',
    category: '服装',
    price: 99,
    stock: 156,
    status: '在售',
  },
  {
    id: 5,
    name: '牛仔裤',
    sku: 'JEAN-001',
    category: '服装',
    price: 299,
    stock: 5,
    status: '在售',
  },
]);

const filteredProducts = computed(() => {
  if (!searchQuery.value) {
    return products.value;
  }
  const query = searchQuery.value.toLowerCase();
  return products.value.filter(
    (product) =>
      product.name.toLowerCase().includes(query) ||
      product.sku.toLowerCase().includes(query)
  );
});
</script>

