# 🎵 歌手主题音乐播放器网站

> **定制一个你喜欢的歌手主题的音乐播放器网站**（纯前端 + Node.js 后端）
>
> 本项目以 **周杰伦** 为案例主题，但你只需替换歌曲数据和图片资源，即可变为任何歌手的专属音乐站。

## ✨ 功能特性

- 🎧 在线音乐播放器（支持播放/暂停、上下曲、进度控制、音量调节）
- 🏠 首页轮播 Banner + 热门推荐
- 📋 歌曲列表页（支持搜索、分类筛选）
- 🎤 演唱会信息展示页
- 👤 歌手介绍页（以周杰伦为例）
- ❤️ 收藏功能（基于 localStorage）
- 📱 全响应式设计，支持移动端
- 🔄 跨页面播放状态保持

## 🛠 技术栈

- **前端**: HTML5 + CSS3 + Vanilla JavaScript（无框架依赖）
- **后端**: Node.js + Express
- **图标**: Font Awesome
- **字体**: Google Fonts (Ma Shan Zheng)

## 📂 项目结构

```
jay-music-web/
├── index.html          # 首页
├── list.html           # 歌曲列表
├── concert.html        # 演唱会
├── about.html          # 歌手介绍
├── collect.html        # 我的收藏
├── css/                # 样式文件
├── js/                 # JavaScript 文件
├── server/             # 后端服务器
├── img/                # 图片资源（需自行添加）
└── songs/              # 音频文件（需自行添加）
```

## 🚀 快速开始

### 1. 安装后端依赖

```bash
cd server
npm install
```

### 2. 准备资源文件

由于版权原因，本项目**不包含**音乐文件、专辑封面、宣传照及歌词文本，你需要自行准备：

- **音频文件**: 放入 `songs/` 目录，格式为 MP3
- **图片资源**: 专辑封面放入 `img/` 目录

> 💡 你可以使用自己合法拥有的音乐文件，或使用免费/开源的音乐资源进行测试。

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

直接用浏览器打开 `index.html`，或使用 VS Code 的 Live Server 启动。

## 🎨 自定义为别的歌手

1. **替换歌曲数据** — 修改 `js/songs-data.js` 中的歌曲列表
2. **替换图片资源** — 更换 `img/` 目录下的封面和宣传图
3. **修改介绍内容** — 更新 `about.html` 中的歌手简介
4. **更换主题色** — 编辑 `css/style.css` 中的 `--primary-color` 变量

## 📜 版权声明

- 本项目代码（HTML/CSS/JS）采用 MIT 协议开源
- 项目中**不包含**任何受版权保护的音乐作品、专辑封面、宣传图片或歌词文本
- 所有音频和图片资源路径已替换为占位符，使用者需自行准备合法资源
- 本项目仅供学习交流，请勿用于商业用途

## 📄 License

MIT License
