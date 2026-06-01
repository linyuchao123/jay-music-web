// js/player.js
class MusicPlayer {
    constructor() {
        this.audio = document.getElementById('audioPlayer');
        this.currentSong = null;
        this.songList = [];
        this.currentIndex = -1;
        this.isPlaying = false;
        this.isInitialized = false;
        
        this.init();
    }
    
    async init() {
        // 等待DOM加载完成
        if (!this.audio) {
            setTimeout(() => this.init(), 100);
            return;
        }
        
        this.bindEvents();
        await this.loadSongs();
        this.isInitialized = true;
        
        // 初始化最近播放列表
        this.updateHistoryList();
        
        console.log('🎵 音乐播放器初始化完成');
    }
    
    bindEvents() {
        // 播放器控制按钮
        const playBtn = document.getElementById('playBtn');
        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');
        
        if (playBtn) playBtn.addEventListener('click', () => this.togglePlay());
        if (prevBtn) prevBtn.addEventListener('click', () => this.prev());
        if (nextBtn) nextBtn.addEventListener('click', () => this.next());
        
        // 进度条
        const progressBar = document.getElementById('progressBar');
        if (progressBar) {
            progressBar.addEventListener('click', (e) => {
                const rect = progressBar.getBoundingClientRect();
                const percent = (e.clientX - rect.left) / rect.width;
                this.seek(percent);
            });
        }
        
        // 音量控制
        const volumeBar = document.getElementById('volumeBar');
        if (volumeBar) {
            volumeBar.addEventListener('click', (e) => {
                const rect = volumeBar.getBoundingClientRect();
                const volume = (e.clientX - rect.left) / rect.width;
                this.setVolume(volume);
            });
        }
        
        // 音频事件
        this.audio.addEventListener('timeupdate', () => this.updateProgress());
        this.audio.addEventListener('ended', () => this.next());
        this.audio.addEventListener('loadedmetadata', () => {
            const totalTimeEl = document.getElementById('totalTime');
            if (totalTimeEl) {
                totalTimeEl.textContent = this.formatTime(this.audio.duration);
            }
        });
    }
    
    // ========== 核心播放功能 ==========
    
    // 播放指定歌曲（可以被外部调用）
    playSong(songData) {
        if (!songData || !songData.id) {
            console.error('无效的歌曲数据');
            return false;
        }
        
        // 如果歌曲已经在列表中，直接播放
        const existingIndex = this.songList.findIndex(song => song.id == songData.id);
        if (existingIndex !== -1) {
            this.loadSong(existingIndex);
            this.play();
            return true;
        }
        
        // 否则添加到列表并播放
        const newSong = {
            id: songData.id,
            title: songData.title || songData.name,
            artist: songData.artist || '周杰伦',
            album: songData.album || '未知专辑',
            duration: songData.duration || 0,
            url: songData.url || '',
            cover: songData.cover || songData.img || 'img/default.jpg'
        };
        
        this.songList.push(newSong);
        this.loadSong(this.songList.length - 1);
        this.play();
        return true;
    }
    
    // 通过ID播放歌曲
    playSongById(songId) {
        const index = this.songList.findIndex(song => song.id == songId);
        if (index !== -1) {
            this.loadSong(index);
            this.play();
            return true;
        }
        return false;
    }
    
    // 通过名称播放歌曲
    playSongByName(songName) {
        const index = this.songList.findIndex(song => 
            song.title.includes(songName) || songName.includes(song.title)
        );
        if (index !== -1) {
            this.loadSong(index);
            this.play();
            return true;
        }
        return false;
    }
    
    // 加载并播放歌曲
    async loadAndPlay(song) {
        if (!this.isInitialized) {
            console.log('播放器初始化中，请稍候...');
            setTimeout(() => this.loadAndPlay(song), 500);
            return;
        }
        
        return this.playSong(song);
    }
    
    // ========== 内部方法 ==========
    
    async loadSongs() {
        try {
            const response = await fetch('http://localhost:3000/api/songs');
            const data = await response.json();
            
            if (data.success) {
                this.songList = data.data;
                console.log(`🎶 加载了 ${this.songList.length} 首歌曲`);
                
                // 恢复上次播放
                const lastPlay = localStorage.getItem('lastPlaySong');
                if (lastPlay) {
                    const lastSong = JSON.parse(lastPlay);
                    const index = this.songList.findIndex(song => song.id == lastSong.id);
                    if (index !== -1) {
                        this.loadSong(index);
                        // 不自动播放，等待用户点击
                    }
                }
            }
        } catch (error) {
            console.warn('无法连接到后端，使用本地歌曲数据');
            this.loadLocalSongs();
        }
    }
    
    loadLocalSongs() {
        this.songList = [
            {
                id: 1,
                title: '七里香',
                artist: '周杰伦',
                album: '七里香',
                duration: 297,
                url: 'songs/qilixiang.mp3',
                cover: 'img/albums/七里香.jpg'
            },
            {
                id: 2,
                title: '晴天',
                artist: '周杰伦',
                album: '叶惠美',
                duration: 269,
                url: 'songs/qingtian.mp3',
                cover: 'img/albums/叶惠美.jpg'
            },
            {
                id: 3,
                title: '青花瓷',
                artist: '周杰伦',
                album: '我很忙',
                duration: 237,
                url: 'songs/qinghuaci.mp3',
                cover: 'img/albums/我很忙.jpg'
            }
        ];
    }
    
    loadSong(index) {
        if (index < 0 || index >= this.songList.length) {
            console.error('歌曲索引无效');
            return;
        }
        
        this.currentIndex = index;
        this.currentSong = this.songList[index];
        
        // 设置音频源
        this.audio.src = this.currentSong.url;
        
        // 更新播放器UI
        this.updatePlayerUI();
        
        // 保存播放记录
        localStorage.setItem('lastPlaySong', JSON.stringify(this.currentSong));
        this.recordPlayHistory();
    }
    
    updatePlayerUI() {
        if (!this.currentSong) return;
        
        // 更新歌曲信息
        const songNameEl = document.getElementById('playerSongName');
        const singerEl = document.getElementById('playerSongSinger');
        const albumImgEl = document.getElementById('playerAlbum');
        
        if (songNameEl) songNameEl.textContent = this.currentSong.title;
        if (singerEl) singerEl.textContent = `${this.currentSong.artist} - ${this.currentSong.album}`;
        if (albumImgEl) albumImgEl.src = this.currentSong.cover;
    }
    
    play() {
        if (!this.currentSong) {
            if (this.songList.length > 0) {
                this.loadSong(0);
            } else {
                console.error('没有可播放的歌曲');
                return;
            }
        }
        
        this.audio.play().then(() => {
            this.isPlaying = true;
            const playIcon = document.getElementById('playIcon');
            if (playIcon) playIcon.className = 'fa fa-pause';
            
            // 显示播放器
            this.showPlayer();
            
            // 发送播放统计
            this.sendPlayStat();
        }).catch(error => {
            console.error('播放失败:', error);
            this.showToast('播放失败，请检查音乐文件');
        });
    }
    
    pause() {
        this.audio.pause();
        this.isPlaying = false;
        const playIcon = document.getElementById('playIcon');
        if (playIcon) playIcon.className = 'fa fa-play';
    }
    
    togglePlay() {
        if (this.isPlaying) {
            this.pause();
        } else {
            this.play();
        }
    }
    
    prev() {
        if (this.songList.length === 0) return;
        
        let newIndex = this.currentIndex - 1;
        if (newIndex < 0) newIndex = this.songList.length - 1;
        
        this.loadSong(newIndex);
        this.play();
    }
    
    next() {
        if (this.songList.length === 0) return;
        
        let newIndex = this.currentIndex + 1;
        if (newIndex >= this.songList.length) newIndex = 0;
        
        this.loadSong(newIndex);
        this.play();
    }
    
    seek(percent) {
        if (this.audio.duration) {
            this.audio.currentTime = this.audio.duration * percent;
        }
    }
    
    setVolume(volume) {
        volume = Math.max(0, Math.min(1, volume));
        this.audio.volume = volume;
        
        const volumeProgress = document.getElementById('volumeProgress');
        const volumeIcon = document.getElementById('volumeIcon');
        
        if (volumeProgress) volumeProgress.style.width = `${volume * 100}%`;
        if (volumeIcon) {
            if (volume === 0) {
                volumeIcon.className = 'fa fa-volume-off';
            } else if (volume < 0.5) {
                volumeIcon.className = 'fa fa-volume-down';
            } else {
                volumeIcon.className = 'fa fa-volume-up';
            }
        }
    }
    
    updateProgress() {
        if (!this.audio.duration) return;
        
        const percent = (this.audio.currentTime / this.audio.duration) * 100;
        const progressEl = document.getElementById('progress');
        const progressDotEl = document.getElementById('progressDot');
        const currentTimeEl = document.getElementById('currentTime');
        
        if (progressEl) progressEl.style.width = `${percent}%`;
        if (progressDotEl) progressDotEl.style.left = `${percent}%`;
        if (currentTimeEl) {
            currentTimeEl.textContent = this.formatTime(this.audio.currentTime);
        }
    }
    
    formatTime(seconds) {
        if (!seconds || isNaN(seconds)) return '00:00';
        
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    
    async sendPlayStat() {
        if (!this.currentSong) return;
        
        try {
            await fetch(`http://localhost:3000/api/play/${this.currentSong.id}`, {
                method: 'POST'
            });
        } catch (error) {
            console.warn('播放统计发送失败，但不影响播放');
        }
    }
    
    recordPlayHistory() {
        if (!this.currentSong) return;
        
        let history = JSON.parse(localStorage.getItem('playHistory') || '[]');
        
        // 移除重复项
        history = history.filter(item => item.id !== this.currentSong.id);
        
        // 添加到历史记录
        history.unshift({
            id: this.currentSong.id,
            title: this.currentSong.title,
            album: this.currentSong.album,
            cover: this.currentSong.cover,
            timestamp: Date.now()
        });
        
        // 只保留最近10条
        history = history.slice(0, 10);
        
        localStorage.setItem('playHistory', JSON.stringify(history));
        this.updateHistoryList();
    }
    
    updateHistoryList() {
        const history = JSON.parse(localStorage.getItem('playHistory') || '[]');
        const historyList = document.getElementById('historyList');
        
        if (!historyList) return;
        
        if (history.length === 0) {
            historyList.innerHTML = '<li class="history__item">暂无播放记录</li>';
            return;
        }
        
        historyList.innerHTML = history.map(item => `
            <li class="history__item" data-id="${item.id}">
                <img src="${item.cover}" alt="${item.title}" class="history__cover">
                <div class="history__info">
                    <div class="history__name">${item.title}</div>
                    <div class="history__album">${item.album}</div>
                </div>
                <button class="history__play-btn" data-id="${item.id}">
                    <i class="fa fa-play"></i>
                </button>
            </li>
        `).join('');
        
        // 绑定历史记录中的播放按钮
        historyList.querySelectorAll('.history__play-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const songId = btn.getAttribute('data-id');
                this.playSongById(songId);
            });
        });
    }
    
    showPlayer() {
        const player = document.getElementById('musicPlayer');
        if (player) {
            player.style.display = 'block';
        }
    }
    
    showToast(message) {
        // 创建提示元素
        const toast = document.createElement('div');
        toast.className = 'toast-message';
        toast.textContent = message;
        toast.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background-color: #e63946;
            color: white;
            padding: 10px 20px;
            border-radius: 4px;
            z-index: 9999;
            animation: slideIn 0.3s ease;
        `;
        
        document.body.appendChild(toast);
        
        setTimeout(() => {
            toast.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }
}

// 全局播放器实例
let globalMusicPlayer = null;

// 初始化播放器
document.addEventListener('DOMContentLoaded', () => {
    globalMusicPlayer = new MusicPlayer();
    window.musicPlayer = globalMusicPlayer;
    
    console.log('🎵 全局播放器已加载');
});

// ========== 全局播放函数（可以被任何地方调用）==========

// 1. 通过歌曲ID播放
window.playMusicById = function(songId) {
    if (globalMusicPlayer && globalMusicPlayer.isInitialized) {
        return globalMusicPlayer.playSongById(songId);
    } else {
        console.warn('播放器尚未初始化');
        return false;
    }
};

// 2. 通过歌曲数据播放
window.playMusic = function(songData) {
    if (globalMusicPlayer && globalMusicPlayer.isInitialized) {
        return globalMusicPlayer.playSong(songData);
    } else {
        console.warn('播放器尚未初始化');
        return false;
    }
};

// 3. 通过歌曲名称播放
window.playMusicByName = function(songName) {
    if (globalMusicPlayer && globalMusicPlayer.isInitialized) {
        return globalMusicPlayer.playSongByName(songName);
    } else {
        console.warn('播放器尚未初始化');
        return false;
    }
};

// 4. 获取当前播放状态
window.getPlayerStatus = function() {
    if (!globalMusicPlayer) return null;
    
    return {
        isPlaying: globalMusicPlayer.isPlaying,
        currentSong: globalMusicPlayer.currentSong,
        currentTime: globalMusicPlayer.audio ? globalMusicPlayer.audio.currentTime : 0,
        duration: globalMusicPlayer.audio ? globalMusicPlayer.audio.duration : 0,
        volume: globalMusicPlayer.audio ? globalMusicPlayer.audio.volume : 1
    };
};