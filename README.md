# 🎵 Jay Chou Music Hub

一个精美的周杰伦音乐主题播放器网站，纯前端实现，搭配 Node.js 后端提供 API 服务。

## ✨ 功能特性

- 🎧 在线音乐播放器（支持播放/暂停、上下曲、进度控制、音量调节）
- 🏠 首页轮播 Banner 展示
- 📋 歌曲列表页（支持搜索、分类筛选）
- 🎤 演唱会信息展示页
- 👤 关于周杰伦介绍页
- ❤️ 收藏功能（基于 localStorage）
- 📱 全响应式设计，支持移动端
- 🔄 跨页面播放状态保持

## 🛠 技术栈

- **前端**: HTML5 + CSS3 + Vanilla JavaScript
- **后端**: Node.js + Express
- **图标**: Font Awesome
- **字体**: Google Fonts (Ma Shan Zheng)

## 📂 项目结构

```
jay-music-web/
├── index.html          # 首页
├── list.html           # 歌曲列表
├── concert.html        # 演唱会
├── about.html          # 关于
├── collect.html        # 我的收藏
├── css/                # 样式文件
│   ├── style.css
│   ├── responsive.css
│   └── concert.css
├── js/                 # JavaScript 文件
│   ├── main.js
│   ├── player.js
│   ├── global-player.js
│   └── songs-data.js
├── server/             # 后端服务器
│   ├── app.js
│   └── package.json
├── img/                # 图片资源（需自行添加）
│   └── placeholder-album.jpg
└── songs/              # 音频文件（需自行添加）
    └── placeholder.mp3
```

## 🚀 快速开始

### 1. 安装后端依赖

```bash
cd server
npm install
```

### 2. 准备资源文件

由于版权原因，本项目**不包含**以下内容，你需要自行准备：

- **音频文件**: 放入 `songs/` 目录，格式为 MP3
- **专辑封面图片**: 放入 `img/` 目录

> 💡 你可以使用自己合法拥有的音乐文件，或者使用免费/开源的音乐资源进行测试。

### 3. 配置歌曲数据

编辑 `js/songs-data.js`，将 `placeholder` 路径替换为你的实际文件路径：

```js
{
    id: "1",
    name: "歌曲名",
    album: "专辑名 (年份)",
    duration: "4:57",
    img: "img/你的封面图.jpg",    // 替换这里
    category: "classic",
    artist: "歌手名",
    url: "songs/你的音频.mp3",     // 替换这里
    year: 2024,
    popularity: 95
}
```

### 4. 启动服务器

```bash
cd server
npm start
```

### 5. 打开前端页面

直接用浏览器打开 `index.html`，或使用 Live Server 等工具启动。

## 📜 版权声明

- 本项目代码（HTML/CSS/JS）采用 MIT 协议开源
- 项目中**不包含**任何周杰伦的音乐作品、专辑封面、宣传图片或歌词文本
- 所有音频和图片资源路径已替换为占位符，使用者需自行准备合法资源
- 本项目仅供学习交流，请勿用于商业用途

## 📄 License

MIT License
