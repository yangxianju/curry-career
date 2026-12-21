# Stephen Curry · 库里生涯

> 🏀 在线地址：https://yangxianju.github.io/curry-career/

一个用 React + Vite 制作的斯蒂芬·库里职业生涯可视化网页。采用勇士蓝金配色，包含滚动动画、生涯数据卡片、带照片的生涯时间线、B 站现场视频弹窗、数据走势图、打法解析、封神之战与荣誉墙，通过 GitHub Actions 自动部署到 GitHub Pages。

## 技术栈

- **React 18** + **Vite 6**
- **Framer Motion** — 滚动入场动画与进度条
- **react-countup** — 数字滚动动画
- **lucide-react** — 图标
- 图表为纯 SVG 手绘，无额外图表库依赖

## 本地运行

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 生产构建
npm run build

# 本地预览构建产物
npm run preview
```

## 部署到 GitHub Pages（完整流程）

### 第零步：准备 GitHub 访问令牌（PAT）

本机没有配置 git 凭证，HTTPS 推送需要 Personal Access Token（账号密码方式已被 GitHub 禁用）。

1. 打开 https://github.com/settings/tokens → **Generate new token** → **Generate new token (classic)**
2. Note 随便填（如 `curry-site`），Expiration 选 `90 days`
3. 勾选 **`repo`** 权限（展开后全选其下子项）
4. 拉到最底部点 **Generate token**，**立即复制**那串 `ghp_` 开头的令牌（只显示一次）

### 第一步：在 GitHub 网页创建空仓库

1. 登录 github.com → 右上角 **+** → **New repository**
2. Repository name 填 `curry-career`
3. 选 **Public**（GitHub Pages 免费版要求公开仓库）
4. **不要**勾选 README、.gitignore、license（保持完全空仓库）
5. 点 **Create repository**

### 第二步：本地推送（本地仓库已 init 并 commit 完成）

```bash
cd /c/Users/15915/WorkBuddy/2026-12-20-15-52-28/curry-career

# 确认分支为 main
git branch -M main

# 关联远程仓库
git remote add origin https://github.com/yangxianju/curry-career.git

# 推送（会弹出凭据窗口）
git push -u origin main
```

弹出凭据窗口时：
- Username 填 `yangxianju`
- Password **粘贴第零步生成的 PAT**（不是 GitHub 登录密码）

> 如果 push 时提示 `remote origin already exists`，说明之前加过，跳过 `git remote add` 那行，或先执行 `git remote remove origin` 再重加。

### 第三步：开启 GitHub Pages

1. 打开仓库 → **Settings** → 左侧 **Pages**
2. **Build and deployment** → Source 选择 **GitHub Actions**
3. 无需手动选择分支，workflow 会自动部署

### 第四步：等待自动部署

- 每次 `git push` 到 `main` 分支，`.github/workflows/deploy.yml` 会自动运行
- 在仓库的 **Actions** 标签可以看到构建进度
- 部署完成后，访问地址格式为：
  `https://<你的用户名>.github.io/curry-career/`

### 日常更新流程

```bash
# 改完代码后
git add .
git commit -m "更新说明"
git push
# 几分钟后网页自动更新
```

## 项目结构

```
curry-career/
├── .github/workflows/deploy.yml   # 自动部署配置
├── public/
│   ├── favicon.svg                # 站点图标
│   └── images/                    # 球员照片与视频封面（已压缩）
├── src/
│   ├── main.jsx                   # 入口
│   ├── App.jsx                    # 主容器 + 导航 + 滚动高亮
│   ├── data/curry.js              # 所有生涯数据（集中维护）
│   ├── components/
│   │   ├── Hero.jsx               # 首屏（文字 + 照片拼贴）
│   │   ├── Ticker.jsx             # 荣誉滚动跑马灯
│   │   ├── Story.jsx              # 球员档案
│   │   ├── StatsSection.jsx       # 生涯数据卡片
│   │   ├── Timeline.jsx           # 生涯时间线（每节点配照片）
│   │   ├── Moments.jsx            # 经典时刻视频（B 站播放器弹窗）
│   │   ├── Records.jsx            # 纪录展示
│   │   ├── Charts.jsx             # 得分 / 单季三分 / 累计三分走势图
│   │   ├── Playstyle.jsx          # 四种打法武器
│   │   ├── Games.jsx              # 封神之战
│   │   ├── Honors.jsx             # 荣誉墙
│   │   ├── VideoModal.jsx         # 全局视频弹窗（B 站播放器）
│   │   └── Footer.jsx             # 页脚
│   └── styles/index.css           # 全部样式
├── index.html
├── package.json
└── vite.config.js
```

## 素材来源

- **照片**：来自 Wikimedia Commons（Keith Allison、Erik Drost 等摄影师，CC BY / CC BY-SA 许可），仅作裁剪压缩，保留在 `public/images/`。
- **视频**：通过 B 站官方外链播放器嵌入（`player.bilibili.com`），版权归原 UP 主所有，网页不存储任何视频文件。视频 ID 集中在 `src/data/curry.js` 的 `videos` 字段，可自行替换。时间线节点、荣誉卡片和封神之战列表中的「看现场」按钮共用同一个弹窗（`VideoModal.jsx`），在对应数据项上填 `video: 'BV...'` 即可接入。
- 若某条视频失效或被删除，可在 `videos` 中更换 `bvid` 与 `poster` 即可。

## 数据来源

NBA 官方球员页、金州勇士官方战报、维基百科。统计截至 **2025-26 赛季结束**。三分命中数等滚动数据会随新赛季更新，修改 `src/data/curry.js` 即可。

本项目为非官方粉丝致敬作品，仅供学习展示使用。
