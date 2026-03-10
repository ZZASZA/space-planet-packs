# 星际扩展包中心 - 使用指南

## 快速开始

### 1. 安装依赖

```powershell
cd C:\Users\huang\Desktop\sfs
npm install
```

### 2. 启动开发服务器

```powershell
npm run dev
```

访问 http://localhost:5173 查看网站

### 3. 构建生产版本

```powershell
npm run build
```

---

## 功能说明

### 首页 (`/`)
- 英雄横幅展示网站主题
- 统计面板显示扩展包总数、下载量等数据
- 精选推荐区域展示高质量扩展包

### 浏览页面 (`/browse`)
- **搜索功能**: 支持按名称、作者、标签搜索（300ms 防抖）
- **分类筛选**: 岩石行星、气态巨行星、恒星、卫星、冰巨星、矮行星、星系系统
- **大小筛选**: < 10MB, 10-50MB, 50-100MB, > 100MB
- **评分筛选**: 3 星+, 4 星+, 4.5 星+
- **排序**: 最新发布、最多下载、最高评分、名称排序
- **响应式布局**: 桌面 3 列、平板2 列、手机 1 列

### 详情页面 (`/pack/:id`)
- 行星可视化画廊（CSS 渐变生成，支持切换视角）
- 完整信息展示（名称、作者、版本、描述、标签）
- 元数据面板（文件大小、下载次数、兼容性）
- 发光下载按钮（模拟下载）
- 星级评分系统（localStorage 持久化）
- 评论区（支持昵称、内容、评分）

### 提交页面 (`/submit`)
**用户可以在线提交自己的扩展包：**
1. 填写基本信息（名称、作者、版本、分类）
2. 编写描述（简短描述 + 详细介绍）
3. 添加标签（逗号分隔）
4. 选择兼容的模拟器
5. 上传图片（缩略图 + 详情图片，自动压缩到 2MB 内）
6. 设置文件大小和星球颜色
7. 提交后等待管理员审核

**图片处理：**
- 自动压缩图片到 1920x1080 以内
- JPEG 格式，80% 质量
- Base64 编码存储在 localStorage
- 存储空间使用提醒（超过 80% 时警告）

### 管理后台 (`/admin`)
**管理员可以：**
1. **审核提交**: 查看待审核的扩展包，通过或拒绝
2. **编辑扩展包**: 修改任何扩展包的信息
3. **删除扩展包**: 移除不合适的扩展包
4. **查看所有扩展包**: 包括内置的 15 个和用户提交的

**审核流程：**
1. 用户提交后状态为 `pending`
2. 管理员在「待审核」标签页查看
3. 点击绿色对勾批准，或红色 X 拒绝
4. 批准的扩展包会自动添加到浏览页面
5. 已通过的扩展包可在「已通过」标签页查看

---

## 数据存储说明

### localStorage 键值

| 键名 | 用途 | 数据格式 |
|------|------|----------|
| `sfs_ratings` | 用户评分 | `{ [packId]: number }` |
| `sfs_comments` | 用户评论 | `{ [packId]: Comment[] }` |
| `sfs_submissions` | 提交的扩展包 | `Submission[]` |
| `sfs_custom_packs` | 已批准的用户扩展包 | `Pack[]` |
| `sfs_images_${packId}` | 扩展包图片 | `{ thumbnail, images }` |

### 注意事项

⚠️ **localStorage 限制：**
- 总容量约 5-10MB
- 图片以 Base64 存储，会占用较多空间
- 建议生产环境使用后端 API + 云存储

💡 **优化建议：**
1. 定期清理 rejected 的提交
2. 压缩图片到合适尺寸
3. 考虑使用 IndexedDB 存储大文件
4. 或使用图床服务（ImgBB、Cloudinary）

---

## 直接编辑 JSON 文件添加扩展包

除了在线提交，你也可以直接编辑 `src/data/planetPacks.json` 来添加扩展包：

### 数据结构

```json
{
  "id": "unique-id-here",
  "name": "扩展包名称",
  "author": "作者名",
  "version": "1.0.0",
  "description": "简短描述（1-2 句）",
  "longDescription": "详细描述（支持多段）",
  "category": "rocky|gas_giant|star|moon|ice|dwarf|system",
  "tags": ["标签 1", "标签 2"],
  "thumbnail": "",
  "images": [],
  "fileSize": 52428800,
  "downloadUrl": "#",
  "downloadCount": 0,
  "rating": 4.5,
  "ratingCount": 100,
  "createdAt": "2026-01-01",
  "updatedAt": "2026-01-15",
  "compatibility": ["SpaceEngine", "Universe Sandbox", "通用"],
  "featured": false,
  "color": "#6366f1"
}
```

### 分类选项

| 值 | 中文名 | 图标 |
|----|--------|------|
| `rocky` | 岩石行星 | 🪨 |
| `gas_giant` | 气态巨行星 | 🟠 |
| `star` | 恒星 | ⭐ |
| `moon` | 卫星 | 🌙 |
| `ice` | 冰巨星 | 🧊 |
| `dwarf` | 矮行星 | 🔵 |
| `system` | 星系系统 | 🌌 |

### 示例

```json
{
  "id": "my-custom-planet",
  "name": "我的自定义行星",
  "author": "张三",
  "version": "1.0.0",
  "description": "一颗位于宜居带的类地行星。",
  "longDescription": "这颗行星围绕一颗 G 型主序星运行，公转周期 380 天。\n\n表面温度适宜，可能存在液态水海洋。大气层主要成分为氮气 (78%) 和氧气 (21%)。",
  "category": "rocky",
  "tags": ["宜居带", "类地行星", "自定义"],
  "thumbnail": "",
  "images": [],
  "fileSize": 104857600,
  "downloadUrl": "#",
  "downloadCount": 0,
  "rating": 0,
  "ratingCount": 0,
  "createdAt": "2026-03-10",
  "updatedAt": "2026-03-10",
  "compatibility": ["SpaceEngine", "通用"],
  "featured": false,
  "color": "#4a90d9"
}
```

---

## 跨电脑访问方案

### 方案 1: Vercel 部署（推荐）

**优点：**
- 完全免费
- 自动 HTTPS
- 全球 CDN 加速
- 一键部署

**步骤：**
1. 访问 https://vercel.com
2. 用 GitHub 账号登录
3. 导入本项目仓库
4. 自动构建并部署
5. 获得 `https://your-project.vercel.app` 域名

详见下方「Vercel 部署指南」章节

### 方案 2: 局域网访问

**适用场景：** 临时演示、内部测试

**步骤：**
1. 在你电脑上运行 `npm run dev`
2. Vite 会显示本地 IP 地址（如 `http://192.168.1.100:5173`）
3. 确保其他设备连接同一 WiFi
4. 在其他设备浏览器访问该 IP 地址

**注意：**
- 如果看不到 IP 地址，修改 `vite.config.js`:
```js
export default defineConfig({
  plugins: [react()],
  server: {
    host: true // 允许外部访问
  }
})
```

### 方案 3: GitHub Pages

**优点：** 免费、稳定
**缺点：** 需要 GitHub 账号

**步骤：**
1. 创建 GitHub 仓库并推送代码
2. 安装 `gh-pages`: `npm install --save-dev gh-pages`
3. 在 `package.json` 添加:
```json
{
  "homepage": "https://your-username.github.io/your-repo",
  "scripts": {
    "deploy": "npm run build && gh-pages -d dist"
  }
}
```
4. 运行 `npm run deploy`
5. 访问 `https://your-username.github.io/your-repo`

---

## Vercel 部署指南

### 前置准备

1. 注册 GitHub 账号（如果没有）
2. 安装 Git: https://git-scm.com/downloads

### 步骤

#### 1. 初始化 Git 仓库

```powershell
cd C:\Users\huang\Desktop\sfs
git init
git add .
git commit -m "Initial commit"
```

#### 2. 创建 GitHub 仓库

1. 访问 https://github.com/new
2. 输入仓库名（如 `space-planet-packs`）
3. 设为 Public
4. 点击「Create repository」

#### 3. 推送代码到 GitHub

```powershell
git remote add origin https://github.com/YOUR_USERNAME/space-planet-packs.git
git branch -M main
git push -u origin main
```

#### 4. 部署到 Vercel

**方法 A: Vercel 官网部署**
1. 访问 https://vercel.com
2. 点击「Sign Up」用 GitHub 登录
3. 点击「Add New Project」
4. 选择 `space-planet-packs` 仓库
5. 点击「Import」
6. 保持默认设置，点击「Deploy」
7. 等待构建完成，获得 `https://space-planet-packs.vercel.app` 域名

**方法 B: Vercel CLI 部署**
```powershell
# 安装 Vercel CLI
npm install -g vercel

# 登录
vercel login

# 部署
vercel

# 生产部署
vercel --prod
```

#### 5. 自定义域名（可选）

1. 在 Vercel Dashboard 进入项目
2. 点击「Settings」→「Domains」
3. 添加你的域名
4. 按照提示配置 DNS

### 注意事项

⚠️ **localStorage 限制：**
- Vercel 部署的是静态网站
- 所有数据存储在用户浏览器的 localStorage
- 不同用户的数据不会共享
- 刷新页面数据不会丢失，但清除缓存会丢失

💡 **解决方案：**
如需真正的数据共享和持久化，需要：
1. 搭建后端 API（Node.js + Express / Python + FastAPI）
2. 使用数据库（MongoDB / PostgreSQL）
3. 部署到云服务（Heroku / Railway / Render）
4. 修改前端调用 API 而非 localStorage

---

## 常见问题

### Q: 为什么我上传的图片不显示？

A: 检查以下几点：
1. 图片格式是否为 JPG/PNG/WebP
2. 图片大小是否超过 2MB
3. localStorage 空间是否充足（访问率超过 80% 时会提示）
4. 尝试清除浏览器缓存后重试

### Q: 如何让其他人看到我的扩展包？

A: 有两种方式：
1. **在线提交**: 访问 `/submit` 页面填写并提交，管理员审核后所有人可见
2. **直接编辑 JSON**: 修改 `src/data/planetPacks.json` 后重新部署网站

### Q: 可以不用 CSS 渐变色，使用真实星球图片吗？

A: 可以，有三种方案：
1. **本地图片**: 将图片放入 `public/images/planets/`，在 JSON 中引用路径
2. **图床服务**: 上传到 ImgBB 等，保存 URL 到 JSON
3. **Base64**: 当前方案，适合小图片

修改 `PackGallery.jsx` 中的渲染逻辑即可切换图片源。

### Q: 如何备份我的数据？

A: 打开浏览器开发者工具（F12），在 Console 中运行：
```javascript
const backup = {
  ratings: localStorage.getItem('sfs_ratings'),
  comments: localStorage.getItem('sfs_comments'),
  submissions: localStorage.getItem('sfs_submissions'),
  customPacks: localStorage.getItem('sfs_custom_packs')
}
console.log(JSON.stringify(backup))
// 复制输出的 JSON 保存为文件
```

恢复时运行：
```javascript
const data = {/* 粘贴备份的 JSON */}
Object.entries(data).forEach(([key, value]) => {
  if (value) localStorage.setItem(key, value)
})
location.reload()
```

---

## 技术栈

- **框架**: React 18 + Vite 6
- **样式**: Tailwind CSS 3
- **路由**: React Router v6
- **动画**: Framer Motion
- **图标**: Lucide React
- **状态管理**: Context + useReducer
- **存储**: localStorage

---

## 更新日志

### v1.0.0 (2026-03-10)
- ✨ 初始版本发布
- ✨ 15 个内置星球扩展包
- ✨ 在线提交功能
- ✨ 管理后台审核系统
- ✨ 图片上传和压缩
- ✨ 评分和评论系统
- ✨ 响应式设计
- ✨ Canvas 星空背景动画

---

## License

MIT © 2026 Space Planet Packs
