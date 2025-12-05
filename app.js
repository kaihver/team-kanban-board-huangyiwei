// 后续将添加创建、删除、拖拽功能
// DOM元素
const taskInput = document.getElementById('task-input');
const addTaskBtn = document.getElementById('add-task-btn');
const todoList = document.querySelector('.kanban-column[data-status="todo"] .task-list');

// 本地存储操作
function getTasks() {
    return JSON.parse(localStorage.getItem('kanbanTasks')) || [];
}
function saveTasks(tasks) {
    localStorage.setItem('kanbanTasks', JSON.stringify(tasks));
}

// 渲染待办任务
function renderTodoTasks() {
    todoList.innerHTML = '';
    const tasks = getTasks();
    tasks.forEach((task, index) => {
        const card = document.createElement('div');
        card.className = 'task-card';
        card.innerHTML = `<p>${task.name}</p><button class="task-delete" data-index="${index}">删除</button>`;
        todoList.appendChild(card);
    });
}

// 创建任务
addTaskBtn.addEventListener('click', () => {
    const name = taskInput.value.trim();
    if (!name) return alert('请输入任务名称！');
    const tasks = getTasks();
    tasks.push({ name, status: 'todo' });
    saveTasks(tasks);
    renderTodoTasks();
    taskInput.value = '';
});

// 删除任务
todoList.addEventListener('click', (e) => {
    if (e.target.classList.contains('task-delete')) {
        const index = e.target.dataset.index;
        const tasks = getTasks();
        tasks.splice(index, 1);
        saveTasks(tasks);
        renderTodoTasks();
    }
});

// 初始化渲染
renderTodoTasks();