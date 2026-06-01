	document.addEventListener('DOMContentLoaded', function() {
    console.log('🎵 初始化页面播放功能...');
    
    // 等待播放器初始化
    let retryCount = 0;
    const maxRetries = 20; // 最多等待10秒
    
    function initPlayButtons() {
        // 首页的播放按钮
        const playButtons = document.querySelectorAll('.song__play-btn');
        console.log(`找到 ${playButtons.length} 个播放按钮`);
        
        playButtons.forEach(btn => {
            // 移除旧的事件监听器
            const newBtn = btn.cloneNode(true);
            btn.parentNode.replaceChild(newBtn, btn);
            
            // 添加新的事件监听器
            newBtn.addEventListener('click', async function(e) {
                e.preventDefault();
                e.stopPropagation();
                
                const songId = this.getAttribute('data-id');
                console.log(`点击播放按钮，歌曲ID: ${songId}`);
                
                // 从卡片中获取歌曲信息
                const songCard = this.closest('.song__card');
                let songData = null;
                
                if (songCard) {
                    const songName = songCard.querySelector('.song__name')?.textContent.trim();
                    const album = songCard.querySelector('.song__album')?.textContent.replace('专辑：', '').trim();
                    const img = songCard.querySelector('.song__cover')?.src;
                    
                    songData = {
                        id: songId,
                        title: songName || '未知歌曲',
                        album: album || '未知专辑',
                        artist: '周杰伦',
                        img: img
                    };
                } else {
                    songData = { id: songId };
                }
                
                // 尝试播放
                if (window.playMusic) {
                    const success = window.playMusic(songData);
                    if (!success) {
                        console.log('播放器尚未就绪，稍后重试...');
                        showToast('播放器加载中...');
                    }
                } else {
                    console.log('播放器函数未定义');
                    showToast('播放功能正在初始化...');
                }
            });
        });
        
        // 为歌曲列表页的播放按钮绑定事件
        const tablePlayButtons = document.querySelectorAll('.song__play-btn');
        tablePlayButtons.forEach(btn => {
            btn.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                
                const songId = this.getAttribute('data-id');
                console.log(`表格播放按钮点击，歌曲ID: ${songId}`);
                
                // 从表格行获取歌曲信息
                const row = this.closest('tr');
                if (row) {
                    const songName = row.querySelector('.song__name-text')?.textContent.trim();
                    const album = row.querySelector('.song__album')?.textContent.trim();
                    const img = row.querySelector('.song__name-img')?.src;
                    
                    const songData = {
                        id: songId,
                        title: songName || '未知歌曲',
                        album: album || '未知专辑',
                        artist: '周杰伦',
                        img: img
                    };
                    
                    if (window.playMusic) {
                        window.playMusic(songData);
                    }
                }
            });
        });
        
        // 为收藏页的播放按钮绑定事件
        const collectPlayButtons = document.querySelectorAll('.collect__play-btn');
        collectPlayButtons.forEach(btn => {
            btn.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                
                const songId = this.getAttribute('data-id');
                console.log(`收藏页播放按钮点击，歌曲ID: ${songId}`);
                
                // 从卡片获取歌曲信息
                const card = this.closest('.collect__song-card');
                if (card) {
                    const songName = card.querySelector('.collect__song-name')?.textContent.trim();
                    const album = card.querySelector('.collect__song-album')?.textContent.trim();
                    const img = card.querySelector('.collect__song-img')?.src;
                    
                    const songData = {
                        id: songId,
                        title: songName || '未知歌曲',
                        album: album || '未知专辑',
                        artist: '周杰伦',
                        img: img
                    };
                    
                    if (window.playMusic) {
                        window.playMusic(songData);
                    }
                }
            });
        });
        
        // 为专辑卡片添加播放功能
        const albumCards = document.querySelectorAll('.album__card');
        albumCards.forEach(card => {
            // 创建播放按钮
            const playBtn = document.createElement('button');
            playBtn.className = 'album__play-btn';
            playBtn.innerHTML = '<i class="fa fa-play"></i>';
            playBtn.style.cssText = `
                position: absolute;
                bottom: 15px;
                right: 15px;
                width: 40px;
                height: 40px;
                border-radius: 50%;
                background: #e63946;
                color: white;
                border: none;
                cursor: pointer;
                opacity: 0;
                transition: opacity 0.3s ease, transform 0.3s ease;
                z-index: 10;
                display: flex;
                align-items: center;
                justify-content: center;
            `;
            
            const coverWrapper = card.querySelector('.album__cover-wrapper');
            if (coverWrapper) {
                coverWrapper.style.position = 'relative';
                coverWrapper.appendChild(playBtn);
                
                card.addEventListener('mouseenter', () => {
                    playBtn.style.opacity = '1';
                    playBtn.style.transform = 'scale(1.1)';
                });
                
                card.addEventListener('mouseleave', () => {
                    playBtn.style.opacity = '0';
                    playBtn.style.transform = 'scale(1)';
                });
                
                playBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    
                    const albumName = card.querySelector('.album__name')?.textContent.trim();
                    const img = card.querySelector('.album__cover')?.src;
                    
                    // 播放专辑第一首歌（这里简化处理）
                    const songData = {
                        id: Math.floor(Math.random() * 1000),
                        title: albumName || '专辑歌曲',
                        album: albumName || '未知专辑',
                        artist: '周杰伦',
                        img: img
                    };
                    
                    if (window.playMusic) {
                        window.playMusic(songData);
                    }
                });
            }
        });
    }
    
    // 定期检查播放器是否就绪
    function checkPlayerReady() {
        if (window.musicPlayer && window.musicPlayer.isInitialized) {
            console.log('播放器已就绪，初始化播放按钮');
            initPlayButtons();
            showToast('播放功能已就绪');
        } else if (retryCount < maxRetries) {
            retryCount++;
            console.log(`等待播放器初始化... (${retryCount}/${maxRetries})`);
            setTimeout(checkPlayerReady, 500);
        } else {
            console.warn('播放器初始化超时');
            // 即使播放器没完全就绪，也初始化按钮
            initPlayButtons();
        }
    }
    
    // 开始检查
    checkPlayerReady();
    
    // 提示函数
    function showToast(message, type = 'info') {
        const toast = document.createElement('div');
        toast.className = 'toast-message';
        toast.textContent = message;
        
        const colors = {
            info: '#e63946',
            success: '#4CAF50',
            warning: '#FF9800',
            error: '#f44336'
        };
        
        toast.style.cssText = `
            position: fixed;
            top: 80px;
            right: 20px;
            background-color: ${colors[type] || colors.info};
            color: white;
            padding: 12px 24px;
            border-radius: 6px;
            z-index: 9999;
            animation: slideIn 0.3s ease;
            font-size: 14px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.2);
        `;
        
        document.body.appendChild(toast);
        
        setTimeout(() => {
            toast.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }
    
    // 添加CSS动画
    if (!document.querySelector('#toast-animations')) {
        const style = document.createElement('style');
        style.id = 'toast-animations';
        style.textContent = `
            @keyframes slideIn {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
            @keyframes slideOut {
                from {
                    transform: translateX(0);
                    opacity: 1;
                }
                to {
                    transform: translateX(100%);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
});