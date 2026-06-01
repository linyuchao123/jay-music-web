// app.js - 简化的音乐服务器
const express = require('express');
const cors = require('cors');
const path = require('path');
const app = express();
const PORT = 3000;

// 启用CORS
app.use(cors());

// 静态文件服务
app.use('/songs', express.static(path.join(__dirname, '../songs')));
app.use('/img', express.static(path.join(__dirname, '../img')));

// 首页路由
app.get('/', (req, res) => {
    res.send(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Jay Chou Music Server</title>
            <style>
                body {
                    font-family: Arial, sans-serif;
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    color: white;
                    height: 100vh;
                    display: flex;
                    flex-direction: column;
                    justify-content: center;
                    align-items: center;
                    text-align: center;
                }
                h1 {
                    font-size: 3rem;
                    margin-bottom: 1rem;
                }
                .container {
                    background: rgba(255,255,255,0.1);
                    padding: 2rem;
                    border-radius: 1rem;
                    backdrop-filter: blur(10px);
                }
                .api-list {
                    text-align: left;
                    margin: 2rem 0;
                }
                code {
                    background: rgba(0,0,0,0.3);
                    padding: 0.2rem 0.5rem;
                    border-radius: 0.3rem;
                }
            </style>
        </head>
        <body>
            <div class="container">
                <h1>🎵 周杰伦音乐服务器</h1>
                <p>服务器运行正常！🎉</p>
                
                <div class="api-list">
                    <h3>可用API接口：</h3>
                    <ul>
                        <li><code>GET /api/songs</code> - 获取歌曲列表</li>
                        <li><code>GET /api/song/:id</code> - 获取单个歌曲信息</li>
                        <li><code>POST /api/play/:id</code> - 记录播放次数</li>
                        <li><code>GET /songs/</code> - 访问音乐文件</li>
                    </ul>
                </div>
                
                <p>访问前端页面: <a href="http://localhost:5500" style="color: #ffeb3b;">http://localhost:5500</a></p>
                <p>服务器端口: <strong>${PORT}</strong></p>
            </div>
        </body>
        </html>
    `);
});

// 获取歌曲列表API
app.get('/api/songs', (req, res) => {
    const songs = [
        {
            id: 1,
            title: '七里香',
            artist: '周杰伦',
            album: '七里香',
            duration: 297,
            url: 'http://localhost:3000/songs/placeholder.mp3',
            cover: 'http://localhost:3000/img/placeholder-album.jpg',
            year: 2004
        },
        {
            id: 2,
            title: '晴天',
            artist: '周杰伦',
            album: '叶惠美',
            duration: 269,
            url: 'http://localhost:3000/songs/placeholder.mp3',
            cover: 'http://localhost:3000/img/placeholder-album.jpg',
            year: 2003
        },
        {
            id: 3,
            title: '青花瓷',
            artist: '周杰伦',
            album: '我很忙',
            duration: 237,
            url: 'http://localhost:3000/songs/placeholder.mp3',
            cover: 'http://localhost:3000/img/placeholder-album.jpg',
            year: 2007
        },
        {
            id: 4,
            title: '东风破',
            artist: '周杰伦',
            album: '八度空间',
            duration: 315,
            url: 'http://localhost:3000/songs/placeholder.mp3',
            cover: 'http://localhost:3000/img/placeholder-album.jpg',
            year: 2002
        },
        {
            id: 5,
            title: '爱在西元前',
            artist: '周杰伦',
            album: '范特西',
            duration: 238,
            url: 'http://localhost:3000/songs/placeholder.mp3',
            cover: 'http://localhost:3000/img/placeholder-album.jpg',
            year: 2001
        },
        {
            id: 6,
            title: '最伟大的作品',
            artist: '周杰伦',
            album: '最伟大的作品',
            duration: 285,
            url: 'http://localhost:3000/songs/placeholder.mp3',
            cover: 'http://localhost:3000/img/placeholder-album.jpg',
            year: 2022
        }
    ];
    
    res.json({
        success: true,
        message: '获取歌曲列表成功',
        data: songs,
        count: songs.length
    });
});

// 获取单个歌曲信息
app.get('/api/song/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const songs = [
        { id: 1, title: '七里香', artist: '周杰伦', duration: 297 },
        { id: 2, title: '晴天', artist: '周杰伦', duration: 269 },
        { id: 3, title: '青花瓷', artist: '周杰伦', duration: 237 },
        { id: 4, title: '东风破', artist: '周杰伦', duration: 315 },
        { id: 5, title: '爱在西元前', artist: '周杰伦', duration: 238 },
        { id: 6, title: '最伟大的作品', artist: '周杰伦', duration: 285 }
    ];
    
    const song = songs.find(s => s.id === id);
    
    if (song) {
        res.json({
            success: true,
            data: song
        });
    } else {
        res.status(404).json({
            success: false,
            message: '歌曲不存在'
        });
    }
});

// 记录播放次数
app.post('/api/play/:id', (req, res) => {
    const songId = req.params.id;
    console.log(`[播放记录] 歌曲ID: ${songId}, 时间: ${new Date().toLocaleString()}`);
    
    res.json({
        success: true,
        message: '播放记录成功',
        songId: songId,
        timestamp: new Date().toISOString()
    });
});

// 搜索歌曲
app.get('/api/search', (req, res) => {
    const query = req.query.q || '';
    console.log(`[搜索] 关键词: ${query}`);
    
    // 模拟搜索结果
    const results = query ? [
        { id: 1, title: '七里香', match: 'title' },
        { id: 2, title: '晴天', match: 'title' }
    ] : [];
    
    res.json({
        success: true,
        data: results,
        query: query
    });
});

// 404处理
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'API接口不存在',
        path: req.path
    });
});

// 启动服务器
app.listen(PORT, () => {
    console.log('=========================================');
    console.log('🎵 周杰伦音乐服务器启动成功！');
    console.log('=========================================');
    console.log(`🚀 服务器地址: http://localhost:${PORT}`);
    console.log(`🎶 歌曲API:    http://localhost:${PORT}/api/songs`);
    console.log(`🎨 图片资源:   http://localhost:${PORT}/img/...`);
    console.log(`📁 音乐文件:   http://localhost:${PORT}/songs/...`);
    console.log('=========================================');
    console.log('💡 提示: 确保你的音乐文件放在 songs/ 文件夹中');
    console.log('=========================================');
});