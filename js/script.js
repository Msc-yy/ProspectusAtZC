// 导航栏切换功能
const navBtns = document.querySelectorAll('.nav-btn');
const contentSections = document.querySelectorAll('.content-section');

navBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // 获取当前按钮对应的section ID
        const sectionId = btn.getAttribute('data-section');
        
        // 移除所有导航按钮的active类
        navBtns.forEach(b => b.classList.remove('active'));
        
        // 给当前点击的按钮添加active类
        btn.classList.add('active');
        
        // 移除所有内容区域的active类
        contentSections.forEach(section => section.classList.remove('active'));
        
        // 显示对应的内容区域
        const targetSection = document.getElementById(sectionId);
        if (targetSection) {
            targetSection.classList.add('active');
        }
    });
});

// 背景图片轮播功能
const header = document.querySelector('.header');
const backgroundImages = [
    'imgs/bj.jpg',
    'imgs/bj2.jpg',
    'imgs/bj3.jpg'
];

let currentImageIndex = 0;

function changeBackground() {
    currentImageIndex = (currentImageIndex + 1) % backgroundImages.length;
    header.style.backgroundImage = `url('${backgroundImages[currentImageIndex]}')`;
}

// 每5秒切换一次背景图片
setInterval(changeBackground, 5000);