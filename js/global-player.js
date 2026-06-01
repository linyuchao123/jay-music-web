// global-player.js - 统一的播放器函数库

// 全局播放状态
let globalPlayerState = {
    currentSong: null,
    isPlaying: false,
    currentTime: 0,
    volume: 0.7,
    playlist: []
};

// 初始化全局播放器
function initGlobalPlayer() {
    // 从localStorage恢复状态
    restoreGlobalPlayerState();
    
    // 绑定事件
    bindGlobalPlayerEvents();
    
    console.log('全局播放器初始化完成');
}

// 播放歌曲
function playGlobalSong(songId, playlist = null) {
    const song = window.songsData ? window.songsData.find(s => s.id === songId) : null;
    if (!song) {
        showToast('歌曲不存在', 'error');
        return false;
    }
    
    const audioPlayer = document.getElementById('globalAudioPlayer');
    if (!audioPlayer) return false;
    
    // 如果播放同一首歌，切换播放状态
    if (globalPlayerState.currentSong && globalPlayerState.currentSong.id === songId) {
        if (globalPlayerState.isPlaying) {
            audioPlayer.pause();
        } else {
            audioPlayer.play();
        }
        return true;
    }
    
    // 更新状态
    globalPlayerState.currentSong = song;
    if (playlist) {
        globalPlayerState.playlist = playlist;
    }
    
    // 更新UI
    updateGlobalPlayerUI(song);
    
    // 设置音频源
    audioPlayer.src = song.url;
    audioPlayer.currentTime = 0;
    audioPlayer.volume = globalPlayerState.volume;
    
    // 播放
    audioPlayer.play().then(() => {
        globalPlayerState.isPlaying = true;
        saveGlobalPlayerState();
        
        // 添加到播放历史
        addToGlobalPlayHistory(song);
        
        showToast(`🎵 正在播放: ${song.name}`, 'success');
    }).catch(error => {
        console.error('播放失败:', error);
        showToast('播放失败，请检查音频文件', 'error');
    });
    
    return true;
}

// 更新全局播放器UI
function updateGlobalPlayerUI(song) {
    const playerAlbum = document.getElementById('playerAlbum');
    const playerSongName = document.getElementById('playerSongName');
    const playerSongArtist = document.getElementById('playerSongArtist');
    const playIcon = document.getElementById('playIcon');
    const globalPlayer = document.getElementById('globalPlayer');
    
    if (playerAlbum) playerAlbum.src = song.img;
    if (playerSongName) playerSongName.textContent = song.name;
    if (playerSongArtist) playerSongArtist.textContent = `${song.artist} - ${song.album}`;
    if (playIcon) playIcon.className = 'fa fa-pause';
    if (globalPlayer) globalPlayer.classList.add('active');
    if (playerAlbum) playerAlbum.classList.add('playing');
}

// 保存全局播放状态
function saveGlobalPlayerState() {
    const audioPlayer = document.getElementById('globalAudioPlayer');
    if (!audioPlayer || !globalPlayerState.currentSong) return;
    
    const state = {
        currentSong: globalPlayerState.currentSong,
        isPlaying: globalPlayerState.isPlaying,
        currentTime: audioPlayer.currentTime,
        volume: audioPlayer.volume,
        playlist: globalPlayerState.playlist,
        timestamp: Date.now()
    };
    
    try {
        localStorage.setItem('jayChouGlobalPlayerState', JSON.stringify(state));
    } catch (error) {
        console.error('保存全局播放状态失败:', error);
    }
}

// 恢复全局播放状态
function restoreGlobalPlayerState() {
    try {
        const saved = JSON.parse(localStorage.getItem('jayChouGlobalPlayerState') || '{}');
        
        if (saved.currentSong && Date.now() - (saved.timestamp || 0) < 3600000) {
            globalPlayerState = saved;
            
            const audioPlayer = document.getElementById('globalAudioPlayer');
            if (audioPlayer && saved.currentSong.url) {
                audioPlayer.src = saved.currentSong.url;
                audioPlayer.currentTime = saved.currentTime || 0;
                audioPlayer.volume = saved.volume || 0.7;
                
                // 更新UI
                updateGlobalPlayerUI(saved.currentSong);
                
                // 如果是播放状态，尝试播放
                if (saved.isPlaying) {
                    setTimeout(() => {
                        audioPlayer.play().catch(error => {
                            console.log('自动播放被阻止');
                        });
                    }, 500);
                }
            }
        }
    } catch (error) {
        console.error('恢复全局播放状态失败:', error);
    }
}

// 绑定全局播放器事件
function bindGlobalPlayerEvents() {
    const audioPlayer = document.getElementById('globalAudioPlayer');
    if (!audioPlayer) return;
    
    // 音频事件
    audioPlayer.addEventListener('play', () => {
        globalPlayerState.isPlaying = true;
        const playIcon = document.getElementById('playIcon');
        if (playIcon) playIcon.className = 'fa fa-pause';
        saveGlobalPlayerState();
    });
    
    audioPlayer.addEventListener('pause', () => {
        globalPlayerState.isPlaying = false;
        const playIcon = document.getElementById('playIcon');
        if (playIcon) playIcon.className = 'fa fa-play';
        const playerAlbum = document.getElementById('playerAlbum');
        if (playerAlbum) playerAlbum.classList.remove('playing');
        saveGlobalPlayerState();
    });
    
    audioPlayer.addEventListener('timeupdate', () => {
        globalPlayerState.currentTime = audioPlayer.currentTime;
        
        // 更新进度条
        const progressFill = document.getElementById('progressFill');
        const progressDot = document.getElementById('progressDot');
        const currentTimeElement = document.getElementById('currentTime');
        
        if (progressFill && !isNaN(audioPlayer.duration) && audioPlayer.duration > 0) {
            const percent = (audioPlayer.currentTime / audioPlayer.duration) * 100;
            progressFill.style.width = `${percent}%`;
            if (progressDot) progressDot.style.left = `${percent}%`;
        }
        
        if (currentTimeElement) {
            const minutes = Math.floor(audioPlayer.currentTime / 60);
            const seconds = Math.floor(audioPlayer.currentTime % 60);
            currentTimeElement.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        }
        
        // 定期保存状态
        if (Date.now() - (window.lastSaveTime || 0) > 1000) {
            saveGlobalPlayerState();
            window.lastSaveTime = Date.now();
        }
    });
    
    audioPlayer.addEventListener('loadedmetadata', () => {
        const totalTimeElement = document.getElementById('totalTime');
        if (totalTimeElement && !isNaN(audioPlayer.duration)) {
            const minutes = Math.floor(audioPlayer.duration / 60);
            const seconds = Math.floor(audioPlayer.duration % 60);
            totalTimeElement.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        }
    });
    
    // 控制按钮事件
    const playBtn = document.getElementById('playBtn');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const progressBar = document.getElementById('progressBar');
    const volumeBar = document.getElementById('volumeBar');
    const volumeBtn = document.getElementById('volumeBtn');
    
    if (playBtn) {
        playBtn.addEventListener('click', () => {
            if (!globalPlayerState.currentSong) {
                showToast('请先选择一首歌曲', 'info');
                return;
            }
            
            if (audioPlayer.paused) {
                audioPlayer.play();
            } else {
                audioPlayer.pause();
            }
        });
    }
    
    if (prevBtn) {
        prevBtn.addEventListener('click', playPrevGlobalSong);
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', playNextGlobalSong);
    }
    
    if (progressBar) {
        progressBar.addEventListener('click', (e) => {
            const rect = progressBar.getBoundingClientRect();
            const percent = (e.clientX - rect.left) / rect.width;
            audioPlayer.currentTime = percent * audioPlayer.duration;
        });
    }
    
    if (volumeBar) {
        volumeBar.addEventListener('click', (e) => {
            const rect = volumeBar.getBoundingClientRect();
            const percent = (e.clientX - rect.left) / rect.width;
            setGlobalVolume(percent);
        });
    }
    
    if (volumeBtn) {
        volumeBtn.addEventListener('click', toggleGlobalMute);
    }
}

// 播放下一首
function playNextGlobalSong() {
    if (!globalPlayerState.currentSong || globalPlayerState.playlist.length === 0) return;
    
    const currentIndex = globalPlayerState.playlist.findIndex(s => s.id === globalPlayerState.currentSong.id);
    const nextIndex = (currentIndex + 1) % globalPlayerState.playlist.length;
    const nextSong = globalPlayerState.playlist[nextIndex];
    
    if (nextSong) {
        playGlobalSong(nextSong.id, globalPlayerState.playlist);
    }
}

// 播放上一首
function playPrevGlobalSong() {
    if (!globalPlayerState.currentSong || globalPlayerState.playlist.length === 0) return;
    
    const currentIndex = globalPlayerState.playlist.findIndex(s => s.id === globalPlayerState.currentSong.id);
    const prevIndex = (currentIndex - 1 + globalPlayerState.playlist.length) % globalPlayerState.playlist.length;
    const prevSong = globalPlayerState.playlist[prevIndex];
    
    if (prevSong) {
        playGlobalSong(prevSong.id, globalPlayerState.playlist);
    }
}

// 设置音量
function setGlobalVolume(volume) {
    const audioPlayer = document.getElementById('globalAudioPlayer');
    if (!audioPlayer) return;
    
    volume = Math.max(0, Math.min(1, volume));
    audioPlayer.volume = volume;
    globalPlayerState.volume = volume;
    updateGlobalVolumeDisplay();
    saveGlobalPlayerState();
}

// 更新音量显示
function updateGlobalVolumeDisplay() {
    const audioPlayer = document.getElementById('globalAudioPlayer');
    if (!audioPlayer) return;
    
    const volumeFill = document.getElementById('volumeFill');
    const volumeIcon = document.getElementById('volumeIcon');
    const volumeDot = document.getElementById('volumeDot');
    
    if (volumeFill) volumeFill.style.width = `${audioPlayer.volume * 100}%`;
    if (volumeDot) volumeDot.style.left = `${audioPlayer.volume * 100}%`;
    
    if (volumeIcon) {
        if (audioPlayer.volume === 0) {
            volumeIcon.className = 'fa fa-volume-off';
        } else if (audioPlayer.volume < 0.5) {
            volumeIcon.className = 'fa fa-volume-down';
        } else {
            volumeIcon.className = 'fa fa-volume-up';
        }
    }
}

// 静音/取消静音
function toggleGlobalMute() {
    const audioPlayer = document.getElementById('globalAudioPlayer');
    if (!audioPlayer) return;
    
    if (audioPlayer.volume > 0) {
        audioPlayer.dataset.previousVolume = audioPlayer.volume;
        audioPlayer.volume = 0;
    } else {
        audioPlayer.volume = parseFloat(audioPlayer.dataset.previousVolume || '0.7');
    }
    updateGlobalVolumeDisplay();
    saveGlobalPlayerState();
}

// 添加到播放历史
function addToGlobalPlayHistory(song) {
    try {
        let history = JSON.parse(localStorage.getItem('globalPlayHistory') || '[]');
        
        // 移除重复项
        history = history.filter(item => item.id !== song.id);
        
        // 添加到开头
        history.unshift({
            id: song.id,
            name: song.name,
            artist: song.artist,
            album: song.album,
            img: song.img,
            timestamp: Date.now()
        });
        
        // 只保留最近的10条记录
        history = history.slice(0, 10);
        
        localStorage.setItem('globalPlayHistory', JSON.stringify(history));
    } catch (error) {
        console.error('保存全局播放历史失败:', error);
    }
}

// 显示提示
function showGlobalToast(message, type = 'info') {
    const colors = {
        info: '#2196F3',
        success: '#4CAF50',
        warning: '#FF9800',
        error: '#f44336'
    };
    
    const toast = document.createElement('div');
    toast.className = 'global-toast';
    toast.textContent = message;
    toast.style.cssText = `
        position: fixed;
        top: 80px;
        right: 20px;
        background-color: ${colors[type] || colors.info};
        color: white;
        padding: 12px 24px;
        border-radius: 8px;
        z-index: 9999;
        animation: slideIn 0.3s ease;
        font-size: 14px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.2);
        font-weight: 500;
    `;
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// 暴露到全局
window.playSong = playGlobalSong;
window.initGlobalPlayer = initGlobalPlayer;
window.showToast = showGlobalToast;

// 页面加载时自动初始化
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initGlobalPlayer);
} else {
    initGlobalPlayer();
}