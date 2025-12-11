document.addEventListener('DOMContentLoaded', () => {
    console.log('App initialized');
    const taskList = document.getElementById('taskList');
    const addTaskForm = document.getElementById('addTaskForm');

    if (!taskList || !addTaskForm) {
        console.error('Critical elements not found');
        return;
    }

    // Fetch and display tasks
    async function fetchTasks() {
        console.log('Fetching tasks...');
        try {
            const response = await fetch('/api/tasks');
            if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
            const tasks = await response.json();
            console.log('Tasks fetched:', tasks);
            renderTasks(tasks);
        } catch (error) {
            console.error('Error fetching tasks:', error);
            taskList.innerHTML = '<div class="loading"><i class="fa-solid fa-triangle-exclamation"></i> Error loading tasks. Please refresh.</div>';
        }
    }

    // Render tasks to DOM
    function renderTasks(tasks) {
        if (!Array.isArray(tasks) || tasks.length === 0) {
            taskList.innerHTML = '<div class="loading">No tasks yet. Add one!</div>';
            return;
        }

        taskList.innerHTML = tasks.map(task => `
            <div class="task-card" data-id="${task.id}">
                <div class="task-content">
                    <h3>${escapeHtml(task.title)}</h3>
                    <p>${escapeHtml(task.description || '')}</p>
                </div>
                <button class="btn-done" onclick="markAsDone(${task.id})">
                    <i class="fa-solid fa-check"></i> Done
                </button>
            </div>
        `).join('');
    }

    // Add new task with Optimistic UI
    addTaskForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        console.log('Form submitted');

        const titleInput = document.getElementById('title');
        const descInput = document.getElementById('description');
        const title = titleInput.value;
        const description = descInput.value;

        if (!title.trim()) return;

        // Optimistic Update
        const tempId = Date.now();
        const optimisticTask = {
            id: tempId,
            title: title,
            description: description,
            isCompleted: false
        };

        // Update UI Immediately
        const taskListContainer = document.getElementById('taskList');

        if (taskListContainer.querySelector('.loading')) {
            taskListContainer.innerHTML = '';
        }

        const taskHtml = `
            <div class="task-card" data-id="${tempId}" style="animation: fadeInUp 0.3s ease-out;">
                <div class="task-content">
                    <h3>${escapeHtml(optimisticTask.title)}</h3>
                    <p>${escapeHtml(optimisticTask.description || '')}</p>
                </div>
                <button class="btn-done" onclick="markAsDone(${tempId})">
                    <i class="fa-solid fa-check"></i> Done
                </button>
            </div>
        `;

        taskListContainer.insertAdjacentHTML('afterbegin', taskHtml);
        addTaskForm.reset();
        showToast('Task added!', 'success');

        try {
            const response = await fetch('/api/tasks', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ title, description }),
            });

            if (!response.ok) throw new Error('Failed to add task');

            const newTask = await response.json();

            // Reconcile ID
            const taskCard = document.querySelector(`.task-card[data-id="${tempId}"]`);
            if (taskCard) {
                taskCard.dataset.id = newTask.id;
                const doneBtn = taskCard.querySelector('.btn-done');
                doneBtn.setAttribute('onclick', `markAsDone(${newTask.id})`);
            }

        } catch (error) {
            console.error('Error adding task:', error);
            showToast('Failed to save task.', 'error');
            const taskCard = document.querySelector(`.task-card[data-id="${tempId}"]`);
            if (taskCard) taskCard.remove();
            titleInput.value = title;
            descInput.value = description;
        }
    });

    // Mark task as done
    window.markAsDone = async (id) => {
        console.log('Marking as done:', id);
        // Optimistic removal
        const taskCard = document.querySelector(`.task-card[data-id="${id}"]`);
        if (taskCard) {
            taskCard.style.transform = 'translateX(100%)';
            taskCard.style.opacity = '0';
            setTimeout(() => taskCard.remove(), 300);
        }

        fireConfetti();
        showToast('Task completed!', 'success');

        try {
            const response = await fetch(`/api/tasks/${id}/done`, { method: 'POST' });
            if (!response.ok) throw new Error('Failed to mark task as done');
            fetchTasks(); // Sync with server
        } catch (error) {
            console.error('Error marking done:', error);
            showToast('Failed to update task.', 'error');
            fetchTasks(); // Revert on error
        }
    };

    // Toast Notification
    function showToast(message, type = 'success') {
        const container = document.getElementById('toast-container');
        if (!container) return;

        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        const icon = type === 'success' ? 'fa-circle-check' : 'fa-circle-exclamation';

        toast.innerHTML = `<i class="fa-solid ${icon}"></i><span class="toast-message">${message}</span>`;
        container.appendChild(toast);

        requestAnimationFrame(() => toast.classList.add('show'));
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }

    // Confetti
    function fireConfetti() {
        const canvas = document.getElementById('confetti-canvas');
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        const particles = [];
        const colors = ['#4f46e5', '#10b981', '#f59e0b', '#ef4444', '#ec4899'];

        for (let i = 0; i < 100; i++) {
            particles.push({
                x: canvas.width / 2,
                y: canvas.height / 2,
                color: colors[Math.floor(Math.random() * colors.length)],
                velocity: { x: (Math.random() - 0.5) * 10, y: (Math.random() - 0.5) * 10 },
                alpha: 1,
                size: Math.random() * 5 + 2
            });
        }

        function animate() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            let active = false;
            particles.forEach(p => {
                if (p.alpha > 0) {
                    active = true;
                    p.x += p.velocity.x;
                    p.y += p.velocity.y;
                    p.velocity.y += 0.1;
                    p.alpha -= 0.01;
                    ctx.globalAlpha = p.alpha;
                    ctx.fillStyle = p.color;
                    ctx.beginPath();
                    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                    ctx.fill();
                }
            });
            if (active) requestAnimationFrame(animate);
            else ctx.clearRect(0, 0, canvas.width, canvas.height);
        }
        animate();
    }

    function escapeHtml(text) {
        if (!text) return '';
        return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");
    }

    fetchTasks();
});
