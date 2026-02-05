<template>
  <div class="space-y-6 p-6">
    <!-- 页面标题和操作栏 -->
    <div class="flex items-center justify-between">
      <h1 class="text-3xl font-bold text-gray-800 dark:text-white">产品管理</h1>
      <button
        class="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors flex items-center space-x-2 shadow-md hover:shadow-lg"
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
        class="bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 rounded-xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-700"
      >
        <div class="flex items-center justify-between">
          <div class="flex-1">
            <p class="text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">
              {{ stat.title }}
            </p>
            <p class="text-4xl font-bold text-gray-800 dark:text-white mb-2">{{ stat.value }}</p>
            <div class="flex items-center space-x-1">
              <span
                class="text-sm font-semibold"
                :class="stat.change > 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'"
              >
                {{ stat.change > 0 ? '↑' : '↓' }} {{ Math.abs(stat.change) }}%
              </span>
              <span class="text-xs text-gray-500 dark:text-gray-400">较上月</span>
            </div>
          </div>
          <div class="text-5xl opacity-80">{{ stat.icon }}</div>
        </div>
      </div>
    </div>

    <!-- 搜索和筛选卡片 -->
    <div class="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 border border-gray-200 dark:border-gray-700">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
        <input
          v-model="searchQuery"
          type="text"
          class="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white transition-all"
          placeholder="搜索产品名称、SKU..."
        />
        <select
          class="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white transition-all"
        >
          <option value="">全部分类</option>
          <option value="electronics">电子产品</option>
          <option value="clothing">服装</option>
          <option value="food">食品</option>
        </select>
        <select
          class="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white transition-all"
        >
          <option value="">全部状态</option>
          <option value="active">在售</option>
          <option value="out_of_stock">缺货</option>
          <option value="discontinued">已下架</option>
        </select>
        <button
          class="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors shadow-md hover:shadow-lg"
        >
          搜索
        </button>
      </div>
    </div>

    <!-- 产品列表卡片 -->
    <div class="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden border border-gray-200 dark:border-gray-700">
      <div class="overflow-x-auto">
        <table class="w-full">
          <thead class="bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-700 dark:to-gray-800">
            <tr>
              <th class="text-left py-4 px-6 text-sm font-semibold text-gray-700 dark:text-gray-300">
                产品信息
              </th>
              <th class="text-left py-4 px-6 text-sm font-semibold text-gray-700 dark:text-gray-300">
                分类
              </th>
              <th class="text-left py-4 px-6 text-sm font-semibold text-gray-700 dark:text-gray-300">
                价格
              </th>
              <th class="text-left py-4 px-6 text-sm font-semibold text-gray-700 dark:text-gray-300">
                库存
              </th>
              <th class="text-left py-4 px-6 text-sm font-semibold text-gray-700 dark:text-gray-300">
                状态
              </th>
              <th class="text-left py-4 px-6 text-sm font-semibold text-gray-700 dark:text-gray-300">
                操作
              </th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="product in filteredProducts"
              :key="product.id"
              class="border-b border-gray-100 dark:border-gray-800 hover:bg-blue-50 dark:hover:bg-gray-700 transition-all duration-200"
            >
              <td class="py-4 px-6">
                <div class="flex items-center space-x-4">
                  <div
                    class="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-400 via-purple-500 to-pink-500 flex items-center justify-center text-white font-bold text-xl shadow-lg"
                  >
                    {{ product.name.charAt(0) }}
                  </div>
                  <div>
                    <p class="font-semibold text-gray-800 dark:text-white text-base">
                      {{ product.name }}
                    </p>
                    <p class="text-sm text-gray-500 dark:text-gray-400 mt-1">
                      SKU: {{ product.sku }}
                    </p>
                  </div>
                </div>
              </td>
              <td class="py-4 px-6">
                <span
                  class="px-4 py-1.5 rounded-full text-xs font-semibold bg-gradient-to-r from-blue-100 to-blue-200 text-blue-800 dark:from-blue-900 dark:to-blue-800 dark:text-blue-200 shadow-sm"
                >
                  {{ product.category }}
                </span>
              </td>
              <td class="py-4 px-6">
                <span class="font-bold text-lg text-gray-800 dark:text-white">
                  ¥{{ product.price.toLocaleString() }}
                </span>
              </td>
              <td class="py-4 px-6">
                <span
                  class="font-semibold text-base"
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
              <td class="py-4 px-6">
                <span
                  class="px-4 py-1.5 rounded-full text-xs font-semibold shadow-sm"
                  :class="{
                    'bg-gradient-to-r from-green-100 to-green-200 text-green-800 dark:from-green-900 dark:to-green-800 dark:text-green-200':
                      product.status === '在售',
                    'bg-gradient-to-r from-yellow-100 to-yellow-200 text-yellow-800 dark:from-yellow-900 dark:to-yellow-800 dark:text-yellow-200':
                      product.status === '缺货',
                    'bg-gradient-to-r from-gray-100 to-gray-200 text-gray-800 dark:from-gray-700 dark:to-gray-600 dark:text-gray-200':
                      product.status === '已下架',
                  }"
                >
                  {{ product.status }}
                </span>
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
          <span class="font-bold text-gray-800 dark:text-white">{{ products.length }}</span> 条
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

<style scoped>
/* 使用 WindiCSS/TailwindCSS 的动画和过渡效果 */
</style>

