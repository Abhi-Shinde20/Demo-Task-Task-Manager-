document.addEventListener('DOMContentLoaded', function() {
    const taskForm = document.getElementById('taskForm');
    const tasksContainer = document.getElementById('tasksContainer');

    // Load tasks from localStorage on page load
    loadTasks();

    // Form submission handler
    let editingTaskId = null;
    
    taskForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const title = document.getElementById('taskTitle').value;
        const description = document.getElementById('taskDescription').value;
        const status = document.getElementById('taskStatus').value;
        const priority = document.getElementById('taskPriority').value;

        if (title.trim() === '') {
            alert('Please enter a task title');
            return;
        }

        // Create new task object
        const task = {
            id: editingTaskId || Date.now(),
            title: title,
            description: description,
            status: status,
            priority: priority,
            createdAt: new Date().toISOString()
        };

        if (editingTaskId) {
            // Update existing task
            updateTaskInStorage(task);
            updateTaskInDOM(task);
            editingTaskId = null;
        } else {
            // Add new task
            addTaskToStorage(task);
            addTaskToDOM(task);
        }

        // Reset form
        taskForm.reset();
    });

    // Add task to localStorage
    function addTaskToStorage(task) {
        let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
        tasks.push(task);
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }
    
    // Update task in storage
    function updateTaskInStorage(updatedTask) {
        let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
        const taskIndex = tasks.findIndex(t => t.id == updatedTask.id);
        
        if (taskIndex !== -1) {
            tasks[taskIndex] = updatedTask;
            localStorage.setItem('tasks', JSON.stringify(tasks));
        }
    }
    
    // Update task in DOM
    function updateTaskInDOM(updatedTask) {
        const taskElement = document.querySelector(`.task-card[data-id="${updatedTask.id}"]`);
        
        if (taskElement) {
            taskElement.innerHTML = `
                <h3>${updatedTask.title}</h3>
                <p>${updatedTask.description || 'No description'}</p>
                <div class="task-meta">
                    <span class="status ${updatedTask.status}">${updatedTask.status.replace('_', ' ')}</span>
                    <span class="priority ${updatedTask.priority}">${updatedTask.priority} Priority</span>
                </div>
                <div class="task-actions">
                    <button class="edit-btn" onclick="editTask(${updatedTask.id})">Edit</button>
                    <button class="delete-btn" onclick="deleteTask(${updatedTask.id})">Delete</button>
                </div>
            `;
        }
    }

    // Load tasks from localStorage
    function loadTasks() {
        const tasks = JSON.parse(localStorage.getItem('tasks')) || [];
        
        if (tasks.length === 0) {
            // Show sample task if no tasks exist
            const sampleTask = {
                id: 1,
                title: 'Sample Task',
                description: 'This is a sample task description.',
                status: 'pending',
                priority: 'medium'
            };
            addTaskToDOM(sampleTask);
        } else {
            tasks.forEach(task => addTaskToDOM(task));
        }
    }

    // Add task to DOM
    function addTaskToDOM(task) {
        const taskCard = document.createElement('div');
        taskCard.className = 'task-card';
        taskCard.dataset.id = task.id;

        taskCard.innerHTML = `
            <h3>${task.title}</h3>
            <p>${task.description || 'No description'}</p>
            <div class="task-meta">
                <span class="status ${task.status}">${task.status.replace('_', ' ')}</span>
                <span class="priority ${task.priority}">${task.priority} Priority</span>
            </div>
            <div class="task-actions">
                <button class="edit-btn" onclick="editTask(${task.id})">Edit</button>
                <button class="delete-btn" onclick="deleteTask(${task.id})">Delete</button>
            </div>
        `;

        tasksContainer.appendChild(taskCard);
    }

    // Delete task
    window.deleteTask = function(taskId) {
        if (confirm('Are you sure you want to delete this task?')) {
            let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
            tasks = tasks.filter(task => task.id != taskId);
            localStorage.setItem('tasks', JSON.stringify(tasks));
            
            // Remove from DOM
            const taskElement = document.querySelector(`.task-card[data-id="${taskId}"]`);
            if (taskElement) {
                taskElement.remove();
            }
            
            // If no tasks left, show sample task
            if (tasks.length === 0) {
                tasksContainer.innerHTML = '';
                const sampleTask = {
                    id: 1,
                    title: 'Sample Task',
                    description: 'This is a sample task description.',
                    status: 'pending',
                    priority: 'medium'
                };
                addTaskToDOM(sampleTask);
            }
        }
    }

    // Edit task
    window.editTask = function(taskId) {
        let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
        const taskIndex = tasks.findIndex(t => t.id == taskId);

        if (taskIndex !== -1) {
            const task = tasks[taskIndex];
            
            // Set editing mode
            editingTaskId = taskId;
            
            // Populate form with task data
            document.getElementById('taskTitle').value = task.title;
            document.getElementById('taskDescription').value = task.description;
            document.getElementById('taskStatus').value = task.status;
            document.getElementById('taskPriority').value = task.priority;
            
            // Scroll to form
            taskForm.scrollIntoView({ behavior: 'smooth' });
        }
    }
});