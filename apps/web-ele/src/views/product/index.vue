<template>
  <div class="container mx-auto min-h-screen p-8 bg-white">
    <!-- 标题和新增按钮 -->
    <div class="flex justify-between items-center mb-8">
      <h1 class="text-4xl font-bold text-gray-900">产品管理</h1>
      <button
        class="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-400 text-lg"
        @click="openAddProductModal"
      >
        新增产品
      </button>
    </div>

    <!-- 产品列表 -->
    <div class="overflow-x-auto bg-white rounded-lg shadow-xl p-8">
      <input
        type="text"
        v-model="searchQuery"
        placeholder="搜索产品..."
        class="w-full p-4 text-lg border border-gray-300 rounded-lg mb-6 text-gray-800"
      />
      <table class="min-w-full table-auto">
        <thead>
          <tr class="text-left bg-gray-100">
            <th class="px-6 py-4 text-lg font-semibold text-gray-900">产品名称</th>
            <th class="px-6 py-4 text-lg font-semibold text-gray-900">价格</th>
            <th class="px-6 py-4 text-lg font-semibold text-gray-900">库存</th>
            <th class="px-6 py-4 text-lg font-semibold text-gray-900">操作</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(product, index) in filteredProducts" :key="product.id">
            <td class="px-6 py-4 text-lg text-gray-800">{{ product.name }}</td>
            <td class="px-6 py-4 text-lg text-gray-800">{{ product.price }}</td>
            <td class="px-6 py-4 text-lg text-gray-800">{{ product.stock }}</td>
            <td class="px-6 py-4">
              <button
                class="px-6 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-400 text-lg"
                @click="openEditProductModal(product)"
              >
                编辑
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- 新增/编辑产品 Modal -->
    <div
      v-if="isModalOpen"
      class="fixed inset-0 bg-gray-500 bg-opacity-50 flex justify-center items-center"
    >
      <div class="bg-white rounded-lg p-6 w-96">
        <h2 class="text-2xl font-bold mb-4 text-gray-900">{{ isEditing ? '编辑产品' : '新增产品' }}</h2>
        <form @submit.prevent="handleSubmit">
          <div class="mb-4">
            <label for="product-name" class="block text-lg text-gray-700">产品名称</label>
            <input
              type="text"
              id="product-name"
              v-model="productForm.name"
              required
              class="w-full px-4 py-3 text-lg border border-gray-300 rounded-lg mt-2 text-gray-800"
            />
          </div>

          <div class="mb-4">
            <label for="product-price" class="block text-lg text-gray-700">价格</label>
            <input
              type="number"
              id="product-price"
              v-model="productForm.price"
              required
              class="w-full px-4 py-3 text-lg border border-gray-300 rounded-lg mt-2 text-gray-800"
            />
          </div>

          <div class="mb-4">
            <label for="product-stock" class="block text-lg text-gray-700">库存</label>
            <input
              type="number"
              id="product-stock"
              v-model="productForm.stock"
              required
              class="w-full px-4 py-3 text-lg border border-gray-300 rounded-lg mt-2 text-gray-800"
            />
          </div>

          <div class="flex justify-between">
            <button
              type="button"
              class="px-4 py-3 bg-gray-500 text-white rounded-lg hover:bg-gray-400 text-lg"
              @click="closeModal"
            >
              取消
            </button>
            <button
              type="submit"
              class="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-400 text-lg"
            >
              {{ isEditing ? '保存' : '添加' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';

// 模拟数据
const products = ref([
  { id: 1, name: '产品1', price: 99, stock: 200 },
  { id: 2, name: '产品2', price: 199, stock: 50 },
  { id: 3, name: '产品3', price: 299, stock: 300 },
]);

const isModalOpen = ref(false);
const isEditing = ref(false);
const productForm = ref({ id: null, name: '', price: '', stock: '' });
const searchQuery = ref('');

const openAddProductModal = () => {
  isEditing.value = false;
  productForm.value = { id: null, name: '', price: '', stock: '' };
  isModalOpen.value = true;
};

const openEditProductModal = (product) => {
  isEditing.value = true;
  productForm.value = { ...product };
  isModalOpen.value = true;
};

const closeModal = () => {
  isModalOpen.value = false;
};

const handleSubmit = () => {
  if (isEditing.value) {
    const index = products.value.findIndex((p) => p.id === productForm.value.id);
    if (index !== -1) {
      products.value[index] = { ...productForm.value };
    }
  } else {
    productForm.value.id = Date.now();
    products.value.push({ ...productForm.value });
  }
  closeModal();
};

// 过滤产品列表
const filteredProducts = computed(() => {
  return products.value.filter((product) =>
    product.name.toLowerCase().includes(searchQuery.value.toLowerCase())
  );
});
</script>

<style scoped>
.container {
  max-width: 2000px;
}

.bg-white {
  background-color: white;
}
</style>



