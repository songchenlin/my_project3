# Git 工作流指南

本文档介绍如何在 `my-admin-project` 项目中使用 Git 和 GitHub 进行代码管理和协作。

## 前置准备

1. **安装 Git**: 确保已安装 Git
2. **安装 SourceTree**: 下载并安装 [SourceTree](https://www.sourcetreeapp.com/)
3. **GitHub 账户**: 确保已有 GitHub 账户

## 一、初始化 Git 仓库（如果还没有）

### 1.1 检查 Git 状态

```bash
cd my-admin-project
git status
```

如果已经初始化，跳过此步骤。

### 1.2 初始化 Git 仓库（如果需要）

```bash
git init
git add .
git commit -m "feat: 初始化 vvbin v2 后台管理系统项目"
```

## 二、在 GitHub 上创建仓库

1. 登录 GitHub
2. 点击右上角的 "+" 按钮，选择 "New repository"
3. 填写仓库信息：
   - Repository name: `my-admin-project` (或你喜欢的名称)
   - Description: "基于 vvbin v2 的后台管理系统"
   - 选择 Public 或 Private
   - **不要**勾选 "Initialize this repository with a README"（如果已有代码）
4. 点击 "Create repository"

### 2.1 关联远程仓库并推送

```bash
# 添加远程仓库（将 YOUR_USERNAME 替换为你的 GitHub 用户名）
git remote add origin https://github.com/YOUR_USERNAME/my-admin-project.git

# 推送代码到远程仓库
git branch -M main
git push -u origin main
```

## 三、Gitflow 工作流

### 3.1 分支类型说明

- **main/master**: 主分支，用于生产环境
- **develop**: 开发分支，用于集成开发
- **feature/**: 功能分支，用于开发新功能
- **bugfix/**: 修复分支，用于修复 bug
- **hotfix/**: 热修复分支，用于紧急修复生产问题
- **release/**: 发布分支，用于准备新版本发布

### 3.2 使用 SourceTree 创建分支

#### 方法一：使用 SourceTree GUI

1. 打开 SourceTree
2. 打开项目仓库
3. 点击 "分支" 按钮
4. 输入分支名称，例如：`feature/user-management`
5. 选择基于哪个分支创建（通常是 `main` 或 `develop`）
6. 点击 "创建分支"

#### 方法二：使用命令行

```bash
# 创建并切换到功能分支
git checkout -b feature/user-management

# 或者创建 bugfix 分支
git checkout -b bugfix/fix-login-issue
```

## 四、开发流程示例

### 4.1 创建功能分支

假设我们要添加用户管理功能：

```bash
# 确保在 main 分支上
git checkout main
git pull origin main

# 创建功能分支
git checkout -b feature/user-management

# 在 SourceTree 中，你可以看到新分支已创建
```

### 4.2 开发并提交代码

```bash
# 修改代码后，查看更改
git status

# 添加文件到暂存区
git add .

# 提交更改（使用规范的提交信息）
git commit -m "feat: 添加用户管理功能

- 新增用户管理路由模块
- 实现用户列表页面
- 添加用户搜索和筛选功能"
```

**提交信息规范（Conventional Commits）**:
- `feat`: 新功能
- `fix`: 修复 bug
- `docs`: 文档更新
- `style`: 代码格式调整
- `refactor`: 代码重构
- `test`: 测试相关
- `chore`: 构建/工具相关

### 4.3 推送分支到远程

```bash
# 首次推送需要设置上游分支
git push -u origin feature/user-management

# 后续推送
git push
```

## 五、创建 Pull Request (PR)

### 5.1 在 GitHub 上创建 PR

1. 推送分支后，访问 GitHub 仓库页面
2. 你会看到提示 "Compare & pull request"，点击它
3. 或者点击 "Pull requests" 标签页，然后点击 "New pull request"
4. 选择：
   - **base**: `main` (目标分支)
   - **compare**: `feature/user-management` (你的功能分支)
5. 填写 PR 信息：
   - **Title**: 简洁描述你的更改，例如："feat: 添加用户管理和产品管理功能"
   - **Description**: 详细说明：
     ```markdown
     ## 功能描述
     添加了用户管理和产品管理功能，包括：
     - 用户管理路由模块和页面
     - 产品管理路由模块和页面
     - 使用 TailwindCSS 编写样式
     - 支持搜索、筛选、分页等功能
     
     ## 相关 Issue
     Closes #123
     
     ## 测试说明
     - [x] 已测试用户管理页面
     - [x] 已测试产品管理页面
     - [x] 已测试搜索和筛选功能
     ```
6. 点击 "Create pull request"

## 六、Code Review 流程

### 6.1 请求 Review

创建 PR 后：
1. 在 PR 页面右侧，点击 "Reviewers"
2. 选择要请求 review 的团队成员
3. 添加评论说明需要 review 的重点

### 6.2 进行 Review

作为 Reviewer：
1. 查看 PR 的代码变更
2. 添加评论：
   - **Approve**: 批准合并
   - **Request changes**: 需要修改
   - **Comment**: 仅评论
3. 可以：
   - 在具体行添加评论
   - 提出修改建议
   - 讨论实现方案

### 6.3 处理 Review 反馈

如果收到 "Request changes"：
1. 根据反馈修改代码
2. 提交新的更改：
   ```bash
   git add .
   git commit -m "fix: 根据 review 反馈修改用户管理页面样式"
   git push
   ```
3. PR 会自动更新，通知 reviewer 重新 review

## 七、合并 PR

### 7.1 合并选项

当 PR 被批准后，可以选择合并方式：

1. **Create a merge commit** (推荐)
   - 保留完整的提交历史
   - 适合大多数情况

2. **Squash and merge**
   - 将多个提交合并为一个
   - 保持主分支历史简洁

3. **Rebase and merge**
   - 将提交重新应用到主分支
   - 保持线性历史

### 7.2 执行合并

1. 点击 "Merge pull request"
2. 确认合并信息
3. 点击 "Confirm merge"
4. 可以选择删除已合并的分支

### 7.3 更新本地代码

```bash
# 切换到主分支
git checkout main

# 拉取最新代码
git pull origin main

# 删除已合并的本地分支（可选）
git branch -d feature/user-management
```

## 八、使用 SourceTree 的完整流程

### 8.1 在 SourceTree 中创建分支

1. 打开 SourceTree
2. 右键点击 `main` 分支
3. 选择 "检出 main"
4. 点击 "分支" 按钮
5. 输入分支名：`feature/new-feature`
6. 点击 "创建分支"

### 8.2 提交更改

1. 在 "文件状态" 标签页查看更改
2. 选择要提交的文件
3. 在下方输入提交信息
4. 点击 "提交"

### 8.3 推送分支

1. 点击 "推送" 按钮
2. 选择要推送的分支
3. 勾选 "跟踪远程分支"
4. 点击 "确定"

### 8.4 创建 PR（在 GitHub 网页上）

按照第五节的步骤在 GitHub 上创建 PR。

## 九、当前项目的提交示例

基于我们刚才添加的功能，可以这样提交：

```bash
# 创建功能分支
git checkout -b feature/user-and-product-management

# 添加更改
git add .

# 提交
git commit -m "feat: 添加用户管理和产品管理功能

- 新增用户管理路由模块 (src/router/routes/modules/user.ts)
- 新增产品管理路由模块 (src/router/routes/modules/product.ts)
- 创建用户管理页面 (src/views/user/index.vue)
- 创建产品管理页面 (src/views/product/index.vue)
- 添加中英文国际化文本
- 使用 TailwindCSS 编写响应式样式
- 支持搜索、筛选、分页等功能"

# 推送分支
git push -u origin feature/user-and-product-management
```

## 十、常见场景

### 10.1 修复 Bug

```bash
# 从 main 创建 bugfix 分支
git checkout main
git pull origin main
git checkout -b bugfix/fix-user-search

# 修复并提交
# ... 修改代码 ...
git add .
git commit -m "fix: 修复用户搜索功能不生效的问题"
git push -u origin bugfix/fix-user-search

# 在 GitHub 创建 PR 合并到 main
```

### 10.2 同步主分支的最新代码

```bash
# 在功能分支上
git checkout feature/user-management

# 拉取主分支最新代码
git fetch origin main

# 合并主分支到当前分支
git merge origin/main

# 或者使用 rebase（保持历史线性）
git rebase origin/main

# 解决冲突后推送
git push
```

## 十一、最佳实践

1. **保持分支简洁**: 一个分支只做一件事
2. **及时提交**: 完成一个小功能就提交
3. **规范的提交信息**: 使用 Conventional Commits 格式
4. **及时同步**: 经常从主分支拉取最新代码
5. **代码 Review**: 重要功能必须经过 review
6. **测试**: 提交前确保代码可以正常运行
7. **清理分支**: 合并后及时删除已合并的分支

## 十二、参考资源

- [Git 官方文档](https://git-scm.com/doc)
- [GitHub 文档](https://docs.github.com/)
- [SourceTree 文档](https://confluence.atlassian.com/sourcetreekb)
- [Gitflow 工作流详解](https://blog.csdn.net/sunyctf/article/details/130587970)
- [GitHub PR 文档](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests)

## 快速命令参考

```bash
# 创建并切换分支
git checkout -b feature/xxx

# 提交更改
git add .
git commit -m "feat: 描述"

# 推送分支
git push -u origin feature/xxx

# 同步主分支
git checkout main
git pull origin main
git checkout feature/xxx
git merge main

# 查看分支
git branch -a

# 查看状态
git status

# 查看提交历史
git log --oneline --graph
```

