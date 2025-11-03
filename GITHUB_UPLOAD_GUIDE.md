# GitHub 上传详细步骤指南

## 📋 前置准备

### 1. 确保已安装 Git
在终端运行以下命令检查：
```bash
git --version
```

如果未安装，请访问 [Git官网](https://git-scm.com/downloads) 下载安装。

### 2. 配置 Git 用户信息（如果还未配置）
```bash
git config --global user.name "你的名字"
git config --global user.email "你的邮箱"
```

---

## 🚀 上传步骤

### 第一步：在 GitHub 上创建新仓库

1. 登录你的 GitHub 账号
2. 点击右上角的 **"+"** 按钮，选择 **"New repository"**
3. 填写仓库信息：
   - **Repository name**: `academic-administration-system`（或你喜欢的名字）
   - **Description**: 可填写 "智慧教育管理平台 - EduVision Elite"
   - **Visibility**: 选择 **Public**（公开）或 **Private**（私有）
   - ⚠️ **重要**：**不要**勾选 "Add a README file"、"Add .gitignore" 或 "Choose a license"（因为本地已有这些文件）
4. 点击 **"Create repository"** 创建仓库

### 第二步：复制仓库地址

创建完成后，GitHub 会显示仓库地址，格式如下：
- HTTPS: `https://github.com/你的用户名/academic-administration-system.git`
- SSH: `git@github.com:你的用户名/academic-administration-system.git`

**复制 HTTPS 地址**（推荐，因为不需要配置 SSH）

### 第三步：在本地提交所有更改

在项目根目录执行以下命令：

```bash
# 1. 查看当前更改状态
git status

# 2. 添加所有更改到暂存区
git add .

# 3. 提交更改（使用有意义的提交信息）
git commit -m "初始化项目：智慧教育管理平台 EduVision Elite"

# 4. 添加远程仓库（替换为你的实际仓库地址）
git remote add origin https://github.com/你的用户名/academic-administration-system.git

# 5. 推送代码到 GitHub（首次推送）
git push -u origin main
```

### 第四步：验证上传成功

1. 刷新你的 GitHub 仓库页面
2. 应该能看到所有项目文件已经上传

---

## 📝 常见问题解决

### 问题1：推送时提示需要身份验证

**解决方案**：
- 使用 Personal Access Token（推荐）
  1. GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic)
  2. 点击 "Generate new token"
  3. 勾选 `repo` 权限
  4. 生成后复制 token
  5. 推送时，用户名输入你的 GitHub 用户名，密码输入刚才复制的 token

- 或配置 SSH 密钥（详见 GitHub 官方文档）

### 问题2：提示 "remote origin already exists"

**解决方案**：
```bash
# 查看现有远程仓库
git remote -v

# 如果需要修改远程仓库地址
git remote set-url origin https://github.com/你的用户名/新仓库名.git

# 或者删除后重新添加
git remote remove origin
git remote add origin https://github.com/你的用户名/新仓库名.git
```

### 问题3：推送时提示 "failed to push some refs"

**解决方案**：
```bash
# 先拉取远程更改
git pull origin main --allow-unrelated-histories

# 解决冲突后（如果有），再推送
git push -u origin main
```

### 问题4：想忽略某些文件但忘记添加到 .gitignore

**解决方案**：
```bash
# 编辑 .gitignore 添加要忽略的文件
# 然后从 Git 缓存中删除（但保留本地文件）
git rm --cached 文件名
git commit -m "更新 .gitignore"
git push
```

---

## 🔄 后续更新流程

以后修改代码后，使用以下命令更新 GitHub：

```bash
# 1. 查看更改
git status

# 2. 添加更改
git add .

# 3. 提交更改
git commit -m "描述你的更改内容"

# 4. 推送到 GitHub
git push
```

---

## 📌 重要提示

1. **敏感信息**：确保 `.gitignore` 已正确配置，避免上传敏感信息（如 API 密钥、密码等）
2. **大文件**：GitHub 不推荐上传大文件（>100MB），建议使用 Git LFS
3. **提交信息**：使用清晰、有意义的提交信息，方便后续管理
4. **分支管理**：可以使用分支来开发新功能，主分支保持稳定

---

## ✅ 检查清单

上传前确认：
- [ ] 已创建 GitHub 仓库
- [ ] 已复制仓库地址
- [ ] 已提交所有更改（`git status` 显示 "working tree clean"）
- [ ] 已添加远程仓库（`git remote -v` 显示正确的地址）
- [ ] 已成功推送（`git push` 无错误）

---

**祝上传顺利！** 🎉

