// 模拟数据 - 实际应用中应该从服务器获取
const articles = [
    {
        id: 1,
        title: '示例文章1',
        date: '2025-12-15', // 调整为12月中旬
        summary: '这是一篇示例文章的摘要...',
        content: '这是文章的完整内容...'
    },
    // 更多文章...
];

const mediaItems = [
    {
        id: 1,
        type: 'image',
        url: 'images/sample1.jpg',
        title: '示例图片1',
        date: '2025-12-20' // 调整为12月下旬
    },
    // 更多媒体项...
];

const messages = [
    {
        id: 1,
        name: '访客1',
        content: '很棒的网站！',
        date: '2025-12-10' // 调整为12月10日
    },
    // 更多留言...
];

const friendLinks = [
    {
        name: '友情链接1',
        url: 'https://example.com',
        description: '示例网站'
    },
    // 更多友情链接...
];

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', () => {
    initializeStatBars();
    setupPageTransitions();
    initializeDecorativeElements();
    setupImagePreview();
});

// 设置事件监听器
function setupEventListeners() {
    // 导航栏滚动效果
    document.querySelectorAll('nav a').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            targetElement.scrollIntoView({ behavior: 'smooth' });
        });
    });
}

// 加载最新内容
function loadLatestContent() {
    loadArticles();
    loadMedia();
    loadMessages();
    loadFriendLinks();
    initializeAdCarousel();
}

// 文章搜索功能
function searchArticles() {
    const searchText = document.getElementById('articleSearch').value.toLowerCase();
    const searchDate = document.getElementById('articleDate').value;
    
    const filteredArticles = articles.filter(article => {
        const matchesText = article.title.toLowerCase().includes(searchText) ||
                           article.content.toLowerCase().includes(searchText);
        const matchesDate = !searchDate || article.date === searchDate;
        return matchesText && matchesDate;
    });
    
    displayArticles(filteredArticles);
}

// 显示文章列表
function displayArticles(articlesList) {
    const articlesContainer = document.getElementById('articlesList');
    articlesContainer.innerHTML = '';
    
    articlesList.forEach(article => {
        const articleElement = document.createElement('div');
        articleElement.className = 'article-card';
        articleElement.innerHTML = `
            <h3>${article.title}</h3>
            <p class="date">${article.date}</p>
            <p>${article.summary}</p>
            <button onclick="readMore(${article.id})">阅读更多</button>
        `;
        articlesContainer.appendChild(articleElement);
    });
}

// 媒体搜索功能
function searchMedia() {
    const searchText = document.getElementById('mediaSearch').value.toLowerCase();
    const searchDate = document.getElementById('mediaDate').value;
    
    const filteredMedia = mediaItems.filter(item => {
        const matchesText = item.title.toLowerCase().includes(searchText);
        const matchesDate = !searchDate || item.date === searchDate;
        return matchesText && matchesDate;
    });
    
    displayMedia(filteredMedia);
}

// 显示媒体内容
function displayMedia(mediaList) {
    const mediaContainer = document.getElementById('mediaGrid');
    mediaContainer.innerHTML = '';
    
    mediaList.forEach(item => {
        const mediaElement = document.createElement('div');
        mediaElement.className = 'media-item';
        mediaElement.innerHTML = `
            <img src="${item.url}" alt="${item.title}">
            <div class="media-info">
                <h3>${item.title}</h3>
                <p>${item.date}</p>
            </div>
        `;
        mediaContainer.appendChild(mediaElement);
    });
}

// 提交留言
function submitMessage() {
    const name = document.getElementById('messageName').value;
    const content = document.getElementById('messageContent').value;
    
    if (!name || !content) {
        alert('请填写完整的留言信息！');
        return;
    }
    
    const newMessage = {
        id: messages.length + 1,
        name: name,
        content: content,
        date: new Date().toISOString().split('T')[0] // 新增留言仍为当前日期，如需固定可改为 '2025-12-23'
    };
    
    messages.unshift(newMessage);
    displayMessages();
    
    // 清空表单
    document.getElementById('messageName').value = '';
    document.getElementById('messageContent').value = '';
}

// 显示留言列表
function displayMessages() {
    const messagesContainer = document.getElementById('messagesList');
    messagesContainer.innerHTML = '';
    
    messages.forEach(message => {
        const messageElement = document.createElement('div');
        messageElement.className = 'message-item';
        messageElement.innerHTML = `
            <h4>${message.name}</h4>
            <p>${message.content}</p>
            <small>${message.date}</small>
        `;
        messagesContainer.appendChild(messageElement);
    });
}

// 显示友情链接
function loadFriendLinks() {
    const friendsContainer = document.querySelector('.friends-grid');
    friendsContainer.innerHTML = '';
    
    friendLinks.forEach(link => {
        const linkElement = document.createElement('div');
        linkElement.className = 'friend-link';
        linkElement.innerHTML = `
            <a href="${link.url}" target="_blank">
                <h3>${link.name}</h3>
                <p>${link.description}</p>
            </a>
        `;
        friendsContainer.appendChild(linkElement);
    });
}

// 初始化广告轮播
function initializeAdCarousel() {
    const adContainer = document.querySelector('.ad-carousel');
    // 这里可以添加广告轮播的实现
    adContainer.innerHTML = `
        <div class="ad-item">
            <img src="images/ad1.jpg" alt="广告1">
        </div>
    `;
}

// 阅读更多功能
function readMore(articleId) {
    const article = articles.find(a => a.id === articleId);
    if (article) {
        // 这里可以实现文章详情页面的跳转或弹窗显示
        alert(article.content);
    }
}

// 加载初始数据
function loadArticles() {
    displayArticles(articles);
}

function loadMedia() {
    displayMedia(mediaItems);
}

function loadMessages() {
    displayMessages();
}

// 初始化忍者属性统计条
function initializeStatBars() {
    const statBars = document.querySelectorAll('.stat-bar');
    
    statBars.forEach(bar => {
        const value = bar.getAttribute('data-value');
        // 添加延迟以创建动画效果
        setTimeout(() => {
            bar.style.setProperty('--value', value + '%');
        }, 500);
    });
}

// 初始化装饰元素
function initializeDecorativeElements() {
    // 创建多个苦无和手里剑
    createMultipleElements('kunai', 3);
    createMultipleElements('shuriken', 5);
    createSealMarks(3);
    
    // 开始动画循环
    animateDecorativeElements();
}

// 创建多个相同类型的装饰元素
function createMultipleElements(className, count) {
    const container = document.querySelector('.decorative-elements');
    
    for (let i = 0; i < count; i++) {
        const element = document.createElement('img');
        element.src = `images/${className}.png`;
        element.className = className;
        element.style.left = `${Math.random() * 100}%`;
        element.style.top = `${Math.random() * 100}%`;
        container.appendChild(element);
    }
}

// 创建封印标记
function createSealMarks(count) {
    const container = document.querySelector('.decorative-elements');
    
    for (let i = 0; i < count; i++) {
        const seal = document.createElement('div');
        seal.className = 'seal-mark';
        seal.style.left = `${Math.random() * 100}%`;
        seal.style.top = `${Math.random() * 100}%`;
        container.appendChild(seal);
    }
}

// 动画循环
function animateDecorativeElements() {
    const elements = document.querySelectorAll('.kunai, .shuriken');
    
    elements.forEach(element => {
        // 随机移动元素
        setInterval(() => {
            element.style.left = `${Math.random() * 100}%`;
            element.style.top = `${Math.random() * 100}%`;
        }, 5000 + Math.random() * 5000); // 随机间隔
    });
}

// 设置页面过渡动画
function setupPageTransitions() {
    document.querySelectorAll('.section-card').forEach(card => {
        card.addEventListener('click', (e) => {
            e.preventDefault();
            const href = card.getAttribute('href');
            window.location.href = href;
        });
    });
}

// 图片大图预览功能
function setupImagePreview() {
    const modal = document.getElementById('imageModal');
    const modalImg = document.getElementById('modalImg');
    const modalCaption = document.getElementById('modalCaption');
    const closeBtn = document.querySelector('.close-modal');
    // 监听所有media-item下的img
    document.querySelectorAll('.media-item img').forEach(img => {
        img.style.cursor = 'zoom-in';
        img.addEventListener('click', function() {
            modal.style.display = 'flex';
            modalImg.src = this.src;
            modalCaption.textContent = this.alt || '';
            document.body.style.overflow = 'hidden';
        });
    });
    // 关闭按钮
    closeBtn.addEventListener('click', function() {
        modal.style.display = 'none';
        modalImg.src = '';
        document.body.style.overflow = '';
    });
    // 点击遮罩关闭
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.style.display = 'none';
            modalImg.src = '';
            document.body.style.overflow = '';
        }
    });
}