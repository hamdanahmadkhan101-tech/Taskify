document.addEventListener('DOMContentLoaded', async function() {
    const loading = document.getElementById('loading');
    const tasksList = document.getElementById('tasks-list');
    
    try {
        const response = await fetch('http://localhost:5000/api/data');
        const result = await response.json();
        
        loading.style.display = 'none';
        
        if (response.ok && result.data.length > 0) {
            displayTasks(result.data);
        } else {
            tasksList.innerHTML = '<div class="no-tasks">No tasks found. <a href="index.html">Create your first task</a></div>';
        }
    } catch (error) {
        loading.style.display = 'none';
        tasksList.innerHTML = '<div class="error">Failed to load tasks. Please try again.</div>';
    }
    
    function displayTasks(tasks) {
        tasksList.innerHTML = tasks.map(task => `
            <div class="task-card">
                <h3>${task.title}</h3>
                <p>${task.description}</p>
                <small>Created: ${new Date(task.createdAt).toLocaleDateString()}</small>
            </div>
        `).join('');
    }
});