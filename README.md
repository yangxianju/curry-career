# Stephen Curry · 库里生涯

一个用 React + Vite 制作的斯蒂芬·库里职业生涯可视化网页。采用勇士蓝金配色，包含滚动动画、数据图表、生涯时间线和荣誉墙，通过 GitHub Actions 自动部署到 GitHub Pages。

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

### 第一步：本地初始化仓库并推送

```bash
# 进入项目目录
cd curry-career

# 初始化 git 仓库
git init

# 添加所有文件
git add .

# 提交
git commit -m "Initial commit: Curry career site"

# 关联远程仓库（把 <用户名> 换成你的 GitHub 用户名）
git remote add origin https://github.com/<你的用户名>/curry-career.git

# 推送到 main 分支
git branch -M main
git push -u origin main
```

> 推送前需先在 GitHub 网页上创建一个名为 `curry-career` 的空仓库（不要勾选初始化 README）。

### 第二步：开启 GitHub Pages

1. 打开仓库 → **Settings** → 左侧 **Pages**
2. **Build and deployment** → Source 选择 **GitHub Actions**
3. 无需手动选择分支，workflow 会自动部署

### 第三步：等待自动部署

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
├── public/favicon.svg             # 站点图标
├── src/
│   ├── main.jsx                   # 入口
│   ├── App.jsx                    # 主容器 + 导航
│   ├── data/curry.js              # 所有生涯数据（集中维护）
│   ├── components/
│   │   ├── Hero.jsx               # 首屏
│   │   ├── StatsSection.jsx       # 生涯数据卡片
│   │   ├── Timeline.jsx           # 生涯时间线
│   │   ├── Records.jsx            # 纪录展示
│   │   ├── Charts.jsx             # 得分 / 三分走势图
│   │   ├── Honors.jsx             # 荣誉墙
│   │   └── Footer.jsx             # 页脚
│   └── styles/index.css           # 全部样式
├── index.html
├── package.json
└── vite.config.js
```

## 数据来源

NBA 官方球员页、金州勇士官方战报、维基百科。统计截至 **2025-26 赛季结束**。三分命中数等滚动数据会随新赛季更新，修改 `src/data/curry.js` 即可。

本项目为非官方粉丝致敬作品，仅供学习展示使用。
