// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', () => {
    initializeSkillBars();
    setupBackButton();
    renderFriendLinks();
    renderMessages();
});

// 初始化技能条
function initializeSkillBars() {
    const skillBars = document.querySelectorAll('.skill-bar');
    
    skillBars.forEach(bar => {
        const value = bar.getAttribute('data-value');
        bar.style.setProperty('--value', value + '%');
    });
}

// 设置返回按钮
function setupBackButton() {
    const backLink = document.querySelector('.back-link');
    if (backLink) {
        backLink.addEventListener('click', (e) => {
            e.preventDefault();
            const href = e.target.getAttribute('href');
            window.location.href = href;
        });
    }
}

// 添加页面滚动动画
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// 媒体搜索功能
function searchMedia() {
    const searchInput = document.getElementById('mediaSearch');
    const mediaType = document.getElementById('mediaType');
    const mediaGrid = document.getElementById('mediaGrid');
    const searchTerm = searchInput.value.toLowerCase();
    const selectedType = mediaType.value;

    // 获取所有媒体项
    const mediaItems = mediaGrid.getElementsByClassName('media-item');

    Array.from(mediaItems).forEach(item => {
        const title = item.querySelector('h3').textContent.toLowerCase();
        const description = item.querySelector('p').textContent.toLowerCase();
        const isVideo = item.classList.contains('video-item');
        
        // 检查是否匹配搜索条件
        const matchesSearch = title.includes(searchTerm) || description.includes(searchTerm);
        const matchesType = selectedType === 'all' || 
                          (selectedType === 'video' && isVideo) || 
                          (selectedType === 'image' && !isVideo);

        // 显示或隐藏媒体项
        if (matchesSearch && matchesType) {
            item.style.display = 'flex';
        } else {
            item.style.display = 'none';
        }
    });
}

// 为搜索输入框添加实时搜索功能
document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById('mediaSearch');
    const mediaType = document.getElementById('mediaType');
    
    if (searchInput && mediaType) {
        searchInput.addEventListener('input', searchMedia);
        mediaType.addEventListener('change', searchMedia);
    }
});

// 留下足迹
function renderMessages() {
    const messagesList = document.getElementById('messagesList');
    messagesList.innerHTML = '';
    const messages = JSON.parse(localStorage.getItem('messagesList') || '[]');
    messages.forEach(msg => {
        const card = document.createElement('div');
        card.className = 'message-card';
        card.innerHTML = `
            <div class="message-header">
                <span class="message-author">${escapeHtml(msg.name)}</span>
                <span class="message-date">${escapeHtml(msg.date)}</span>
            </div>
            <p class="message-content">${escapeHtml(msg.content)}</p>
        `;
        messagesList.appendChild(card);
    });
}

function submitMessage() {
    const nameInput = document.getElementById('messageName');
    const contentInput = document.getElementById('messageContent');
    const name = nameInput.value.trim();
    const content = contentInput.value.trim();
    if (!name || !content) {
        alert('请填写您的名字和留言内容！');
        return;
    }
    // 获取当前日期
    const now = new Date();
    const dateStr = now.getFullYear() + '-' + String(now.getMonth()+1).padStart(2,'0') + '-' + String(now.getDate()).padStart(2,'0');
    // 保存到localStorage
    const messages = JSON.parse(localStorage.getItem('messagesList') || '[]');
    messages.unshift({ name, content, date: dateStr });
    localStorage.setItem('messagesList', JSON.stringify(messages));
    renderMessages();
    nameInput.value = '';
    contentInput.value = '';
}

window.submitMessage = submitMessage;

function renderFriendLinks() {
    const grid = document.getElementById('friendsGrid');
    grid.innerHTML = '';
    const links = JSON.parse(localStorage.getItem('friendLinks') || '[]');
    links.forEach(link => {
        const card = document.createElement('div');
        card.className = 'friend-link';
        card.innerHTML = `
            <a href="${escapeHtml(link.url)}" target="_blank" rel="noopener">
                <h3>${escapeHtml(link.name)}</h3>
                <p>${escapeHtml(link.url)}</p>
            </a>
        `;
        grid.appendChild(card);
    });
}

function submitFriendLink() {
    const nameInput = document.getElementById('friendName');
    const urlInput = document.getElementById('friendUrl');
    const name = nameInput.value.trim();
    const url = urlInput.value.trim();
    if (!name || !url) {
        alert('请填写完整的站点名称和网址！');
        return;
    }
    // 保存到localStorage
    const links = JSON.parse(localStorage.getItem('friendLinks') || '[]');
    links.unshift({ name, url });
    localStorage.setItem('friendLinks', JSON.stringify(links));
    renderFriendLinks();
    nameInput.value = '';
    urlInput.value = '';
}
window.submitFriendLink = submitFriendLink;

// 防止XSS
function escapeHtml(str) {
    return str.replace(/[&<>"']/g, function(tag) {
        return ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;','\'':'&#39;'}[tag]||tag);
    });
}

// 页面加载时自动渲染留言
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', renderMessages);
} else {
    renderMessages();
} 