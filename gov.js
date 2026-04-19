// 1. 导航切换逻辑
function showTab(tabId, el) {
    // 隐藏所有面板
    document.querySelectorAll('.tab-pane').forEach(p => p.classList.remove('active'));
    // 取消所有导航高亮
    document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
    
    // 显示当前面板和高亮
    const target = document.getElementById('tab-' + tabId);
    if(target) target.classList.add('active');
    if(el) el.classList.add('active');

    // 如果切换到工作台，初始化雷达图
    if(tabId === 'dashboard') {
        setTimeout(initGovRadar, 100); 
    }
}

// 2. 简易雷达图（复刻自企业端）
function initGovRadar() {
    const canvas = document.getElementById('govRadarCanvas');
    if(!canvas) return;
    const ctx = canvas.getContext('2d');
    const center = 125;
    const radius = 80;
    const labels = ['空气', '水质', '固废', '能耗', '投诉'];
    const data = [85, 75, 90, 60, 80]; // 模拟政务数据

    ctx.clearRect(0, 0, 250, 250);
    
    // 画背景网格
    ctx.strokeStyle = '#e0e0e0';
    ctx.beginPath();
    for(let j=1; j<=5; j++){
        let r = (radius/5)*j;
        for(let i=0; i<5; i++){
            let angle = (Math.PI*2/5)*i - Math.PI/2;
            ctx.lineTo(center + r*Math.cos(angle), center + r*Math.sin(angle));
        }
        ctx.closePath();
    }
    ctx.stroke();

    // 画数据区域
    ctx.fillStyle = 'rgba(20, 168, 0, 0.3)';
    ctx.strokeStyle = '#14a800';
    ctx.beginPath();
    data.forEach((val, i) => {
        let r = (radius/100)*val;
        let angle = (Math.PI*2/5)*i - Math.PI/2;
        ctx.lineTo(center + r*Math.cos(angle), center + r*Math.sin(angle));
    });
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
}

window.onload = () => {
    console.log("政府端管理系统已就绪");
};
// 在 gov.js 中更新 confirmPost 函数
function confirmPost() {
    const title = document.getElementById('post-title')?.value;
    const budget = document.getElementById('post-budget').value;
    const indicator = document.getElementById('post-indicator').value;
    const indicatorVal = document.getElementById('post-indicator-val').value;

    if (!title || !budget) {
        alert("请完整填写任务标题和预算！");
        return;
    }

    // 模拟构造提交对象
    const taskData = {
        title: title,
        budget: budget + " 元",
        target: indicator + ": " + indicatorVal,
        time: new Date().toLocaleDateString()
    };

    console.log("正在发布任务...", taskData);

    // 提示用户
    alert(`任务发布成功！\n预算：￥${budget}\n考核指标：${indicatorVal}`);
    
    // 发布后跳转回首页展示或清空表单
    showTab('display', document.querySelector('.nav-link'));
    // 在 gov.js 的 confirmPost 函数内
const newTaskHTML = `
    <div class="simple-card">
        <div class="card-header">
            <h4 class="card-title">${taskName}</h4>
            <span class="simple-tag">新发布</span>
        </div>
        <div class="card-body">目标：${taskTarget}</div>
        <div class="card-actions">
            <button class="btn-base btn-outline-custom">查看详情</button>
            <button class="btn-base btn-primary-custom">导出报告</button>
        </div>
    </div>
`;
}

function switchGovSubTab(subId) {
    // 1. 切换左侧菜单高亮
    document.querySelectorAll('.menu-item').forEach(item => {
        item.classList.remove('active');
        if(item.innerText.includes(subId === 'feedback-list' ? '举报反馈' : '发布的任务')) {
            item.classList.add('active');
        }
    });

    // 2. 切换右侧内容显示
    document.querySelectorAll('.sub-pane').forEach(pane => {
        pane.classList.add('hidden');
    });
    
    if(subId === 'feedback-list') {
        document.getElementById('sub-feedback-list').classList.remove('hidden');
    } else {
        document.getElementById('sub-published-tasks').classList.remove('hidden');
    }
}

