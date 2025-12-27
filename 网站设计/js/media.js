// 媒体搜索功能
function performMediaSearch() {
    const searchInput = document.getElementById('mediaSearch');
    const mediaType = document.getElementById('mediaType');
    const mediaGrid = document.getElementById('mediaGrid');

    if (!searchInput || !mediaType || !mediaGrid) {
        return;
    }

    const searchTerm = searchInput.value.toLowerCase();
    const selectedType = mediaType.value;

    // 获取所有媒体项
    const mediaItems = mediaGrid.getElementsByClassName('media-item');

    Array.from(mediaItems).forEach(item => {
        const title = item.querySelector('h3')?.textContent.toLowerCase() || '';
        const description = item.querySelector('p')?.textContent.toLowerCase() || '';
        const isVideo = item.classList.contains('video-item');
        
        // 检查是否匹配搜索条件
        const matchesSearch = searchTerm === '' || 
                            title.includes(searchTerm) || 
                            description.includes(searchTerm);
        const matchesType = selectedType === 'all' || 
                          (selectedType === 'video' && isVideo) || 
                          (selectedType === 'image' && !isVideo);

        // 优化：如果搜索框为空，立即显示所有内容，无延迟
        if (searchTerm === '' && matchesType) {
            item.style.display = 'flex';
            item.style.opacity = '1';
        } else if (matchesSearch && matchesType) {
            item.style.display = 'flex';
            setTimeout(() => {
                item.style.opacity = '1';
            }, 10);
        } else {
            item.style.opacity = '0';
            setTimeout(() => {
                if (item.style.opacity === '0') {
                    item.style.display = 'none';
                }
            }, 300);
        }
    });
}

// 初始化媒体页面功能
function initializeMediaPage() {
    const searchInput = document.getElementById('mediaSearch');
    const mediaType = document.getElementById('mediaType');
    const searchButton = document.getElementById('searchButton');
    
    if (searchInput) {
        // 添加输入事件监听
        searchInput.addEventListener('input', performMediaSearch);
        
        // 添加ESC键清除功能
        searchInput.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                searchInput.value = '';
                performMediaSearch();
            }
        });
    }

    if (mediaType) {
        // 添加选择事件监听
        mediaType.addEventListener('change', performMediaSearch);
    }

    if (searchButton) {
        // 添加搜索按钮点击事件
        searchButton.addEventListener('click', (e) => {
            e.preventDefault();
            performMediaSearch();
        });
    }

    // 为所有媒体项添加过渡效果
    const mediaItems = document.getElementsByClassName('media-item');
    Array.from(mediaItems).forEach(item => {
        item.style.transition = 'opacity 0.3s ease';
    });

    setupShareButtons();
}

function setupShareButtons() {
    const shareBtns = document.querySelectorAll('.share-btn');
    shareBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const url = location.origin + '/' + this.getAttribute('data-url');
            // 优先Web Share API
            if (navigator.share) {
                navigator.share({
                    title: '分享影像',
                    url: url
                }).catch(() => {});
            } else if (navigator.clipboard) {
                navigator.clipboard.writeText(url).then(() => {
                    showShareTip(this, '已复制链接！');
                });
            } else {
                // 兼容旧浏览器
                const temp = document.createElement('input');
                temp.value = url;
                document.body.appendChild(temp);
                temp.select();
                document.execCommand('copy');
                document.body.removeChild(temp);
                showShareTip(this, '已复制链接！');
            }
        });
    });
}

function showShareTip(btn, msg) {
    let tip = document.createElement('span');
    tip.className = 'share-tip';
    tip.innerText = msg;
    btn.parentNode.appendChild(tip);
    setTimeout(() => {
        tip.remove();
    }, 1200);
}

// 确保页面完全加载后再初始化
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeMediaPage);
} else {
    initializeMediaPage();
} 