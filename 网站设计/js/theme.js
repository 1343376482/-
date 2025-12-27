// 主题切换
function initTheme() {
    // 从本地存储中获取主题设置
    const savedTheme = localStorage.getItem('theme') || 'dark';
    applyTheme(savedTheme);
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    applyTheme(newTheme);
}

function applyTheme(theme) {
    // 更新文档主题
    document.documentElement.setAttribute('data-theme', theme);
    // 保存到本地存储
    localStorage.setItem('theme', theme);
    // 更新图标
    updateThemeIcon(theme);
    // 更新页面中的其他元素
    updatePageElements(theme);
}

function updateThemeIcon(theme) {
    const themeToggle = document.querySelector('.theme-toggle');
    if (themeToggle) {
        themeToggle.innerHTML = theme === 'light' ? '🌙' : '☀️';
        themeToggle.title = theme === 'light' ? '切换到暗色模式' : '切换到明亮模式';
    }
}

function updatePageElements(theme) {
    // 更新背景遮罩透明度
    const overlay = document.querySelector('.background-overlay');
    if (overlay) {
        overlay.style.transition = 'background 0.3s ease';
    }

    // 更新卡片样式
    const cards = document.querySelectorAll('.ninja-card, .section-card');
    cards.forEach(card => {
        card.style.transition = 'all 0.3s ease';
    });

    // 更新文本颜色
    const textElements = document.querySelectorAll('p, h1, h2, h3, h4, h5, h6, span, a');
    textElements.forEach(element => {
        element.style.transition = 'color 0.3s ease';
    });

    // 更新所有链接的点击事件
    updateLinkBehavior();
}

function updateLinkBehavior() {
    // 获取所有链接
    const links = document.querySelectorAll('a');
    links.forEach(link => {
        // 移除现有的点击事件监听器
        link.removeEventListener('click', handleLinkClick);
        // 添加新的点击事件监听器
        link.addEventListener('click', handleLinkClick);
    });
}

function handleLinkClick(event) {
    // 获取当前主题
    const currentTheme = localStorage.getItem('theme') || 'dark';
    
    // 如果是内部链接（同域名下的链接）
    if (event.currentTarget.href && event.currentTarget.href.startsWith(window.location.origin)) {
        // 将主题信息添加到 URL
        const url = new URL(event.currentTarget.href);
        url.searchParams.set('theme', currentTheme);
        event.currentTarget.href = url.toString();
    }
}

// 在页面加载时初始化主题
document.addEventListener('DOMContentLoaded', () => {
    // 检查 URL 中是否有主题参数
    const urlParams = new URLSearchParams(window.location.search);
    const themeParam = urlParams.get('theme');
    
    if (themeParam) {
        // 如果 URL 中有主题参数，使用该主题
        applyTheme(themeParam);
        // 清除 URL 中的主题参数
        urlParams.delete('theme');
        const newUrl = window.location.pathname + (urlParams.toString() ? '?' + urlParams.toString() : '');
        window.history.replaceState({}, '', newUrl);
    } else {
        // 否则使用本地存储中的主题
        initTheme();
    }

    // 创建主题切换按钮
    if (!document.querySelector('.theme-toggle')) {
        const themeToggle = document.createElement('button');
        themeToggle.className = 'theme-toggle';
        themeToggle.onclick = toggleTheme;
        document.body.appendChild(themeToggle);
    }
});

// 监听页面可见性变化
document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
        // 当页面变为可见时，重新应用主题
        const savedTheme = localStorage.getItem('theme') || 'dark';
        applyTheme(savedTheme);
    }
});

// 监听存储事件，以便在其他标签页更改主题时同步
window.addEventListener('storage', (event) => {
    if (event.key === 'theme') {
        applyTheme(event.newValue || 'dark');
    }
}); 