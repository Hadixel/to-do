const taskForm = document.querySelector('form');
const taskInput = document.getElementById('task-input');
const taskList = document.getElementById('task-list')

let allTasks = getTasks();
updateTaskList();

taskForm.addEventListener('submit', function(e) {
    e.preventDefault();
    addTask();
})

function addTask() {
    const taskText = taskInput.value.trim();
    if (taskText.length > 0) {
        taskObject = {
            text: taskText,
            completed: false
        }
        allTasks.push(taskObject);
        updateTaskList();
        saveTasks();
        taskInput.value = '';
    }
}

function updateTaskList() {
    taskList.innerHTML = '';
    allTasks.forEach((task, taskIndex) => {
        taskItem = createTaskItem(task, taskIndex);
        taskList.appendChild(taskItem);
    })
}

function createTaskItem(task, taskIndex) {
    const taskId = 'task-'+taskIndex;
    const taskLI = document.createElement('li');
    const taskText = task.text;
    taskLI.className = 'task';
    taskLI.innerHTML = `<input type="checkbox" id="${taskId}">
                <label class="checkbox-container" for="${taskId}">
                    <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#e3e3e3"><path d="M382-240 154-468l57-57 171 171 367-367 57 57-424 424Z"/></svg>
                </label>
                <label for="${taskId}" class="task-text">
                    ${taskText}
                </label>
                <button class="delete-btn">
                    <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#e3e3e3"><path d="M280-120q-33 0-56.5-23.5T200-200v-520h-40v-80h200v-40h240v40h200v80h-40v520q0 33-23.5 56.5T680-120H280Zm400-600H280v520h400v-520ZM360-280h80v-360h-80v360Zm160 0h80v-360h-80v360ZM280-720v520-520Z"/></svg>
                </button>`

    const deleteButton = taskLI.querySelector('.delete-btn')
    deleteButton.addEventListener('click', ()=>{
        deleteTaskItem(taskIndex);
    })
    const checkbox = taskLI.querySelector('input[type="checkbox"]');
    checkbox.addEventListener('change', () => {
        allTasks[taskIndex].completed = checkbox.checked;
        saveTasks();
    })
    checkbox.checked = task.completed;
    return taskLI; 
}

function deleteTaskItem(taskIndex) {
    allTasks = allTasks.filter((_, i) => i !== taskIndex);
    saveTasks();
    updateTaskList();
}

function saveTasks() {
    taskJson = JSON.stringify(allTasks);
    localStorage.setItem('tasks', taskJson);
}

function getTasks() {
    const tasks = localStorage.getItem('tasks') || '[]';
    return JSON.parse(tasks);
}