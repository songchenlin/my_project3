<template>
  <div class="min-h-screen bg-gray-100">
    <!-- 顶部导航栏 -->
    <header class="bg-blue-600 text-white p-4">
      <h1 class="text-xl">用户管理系统</h1>
    </header>

    <div class="p-8">
      <!-- 添加用户按钮 -->
      <div class="mb-4">
        <button @click="addUser" class="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition duration-200">添加用户</button>
      </div>

      <!-- 用户列表 -->
<div class="bg-white shadow-md rounded-lg p-6">
  <h2 class="text-lg font-semibold mb-4 text-black">用户列表</h2>
  <table class="min-w-full table-auto border-collapse">
    <thead>
      <tr>
        <th class="border-b p-2 text-left text-black">ID</th>
        <th class="border-b p-2 text-left text-black">用户名</th>
        <th class="border-b p-2 text-left text-black">邮箱</th>
        <th class="border-b p-2 text-left text-black">操作</th>
      </tr>
    </thead>
          <tbody>
            <tr v-for="user in users" :key="user.id">
              <td class="border-b p-2 text-black">{{ user.id }}</td>
              <td class="border-b p-2 text-black">{{ user.name }}</td>
              <td class="border-b p-2 text-black">{{ user.email }}</td>
              <td class="border-b p-2 text-black">
                <button @click="editUser(user)" class="bg-yellow-500 text-white px-3 py-1 rounded-md hover:bg-yellow-600 transition duration-200">编辑</button>
                <button @click="deleteUser(user.id)" class="bg-red-500 text-white px-3 py-1 rounded-md hover:bg-red-600 transition duration-200 ml-2">删除</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- 添加/编辑用户模态框 -->
    <div v-if="showModal" class="fixed inset-0 bg-gray-600 bg-opacity-50 flex justify-center items-center">
      <div class="bg-white p-6 rounded-lg shadow-lg w-1/3">
        <h2 class="text-lg font-semibold mb-4">{{ isEditMode ? '编辑用户' : '添加新用户' }}</h2>
        <div class="mb-4">
          <label class="block text-gray-700 mb-2">用户名</label>
          <input v-model="currentUser.name" type="text" class="w-full p-2 border border-gray-300 rounded-md" placeholder="请输入用户名" />
        </div>
        <div class="mb-4">
          <label class="block text-gray-700 mb-2">邮箱</label>
          <input v-model="currentUser.email" type="email" class="w-full p-2 border border-gray-300 rounded-md" placeholder="请输入邮箱" />
        </div>
        <div class="flex justify-end">
          <button @click="saveUser" class="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition duration-200 mr-2">{{ isEditMode ? '保存' : '提交' }}</button>
          <button @click="closeModal" class="bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition duration-200">取消</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      showModal: false,          // 控制模态框显示
      isEditMode: false,         // 是否处于编辑模式
      currentUser: {             // 当前操作的用户数据
        id: null,
        name: '',
        email: ''
      },
      users: [                   // 用户列表
        { id: 1, name: '张三', email: 'zhangsan@example.com' },
        { id: 2, name: '李四', email: 'lisi@example.com' },
        { id: 3, name: '王五', email: 'wangwu@example.com' }
      ]
    };
  },
  methods: {
    // 打开添加用户模态框
    addUser() {
      this.isEditMode = false;  // 设置为添加模式
      this.currentUser = { id: null, name: '', email: '' };  // 清空当前用户数据
      this.showModal = true;  // 显示模态框
    },
    // 打开编辑用户模态框
    editUser(user) {
      this.isEditMode = true;  // 设置为编辑模式
      this.currentUser = { ...user };  // 将用户信息填入表单
      this.showModal = true;  // 显示模态框
    },
    // 删除用户
    deleteUser(id) {
      this.users = this.users.filter(user => user.id !== id);  // 从数组中删除用户
    },
    // 保存用户（添加或编辑）
    saveUser() {
      if (this.isEditMode) {
        // 编辑用户
        const index = this.users.findIndex(user => user.id === this.currentUser.id);
        if (index !== -1) {
          this.$set(this.users, index, { ...this.currentUser });  // 使用 $set 确保响应式更新
        }
      } else {
        // 添加新用户
        const newUser = {
          id: this.users.length + 1,
          ...this.currentUser
        };
        this.users.push(newUser);
      }
      this.closeModal();  // 关闭模态框
    },
    // 关闭模态框
    closeModal() {
      this.showModal = false;  // 隐藏模态框
    }
  }
};
</script>

<style scoped>
/* 你可以根据需求在这里添加自定义样式 */
</style>
