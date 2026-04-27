// // ── Elements ────────────────────────────────
// const taskInput  = document.getElementById('taskInput')
// const addBtn     = document.getElementById('addBtn')
// const taskList   = document.getElementById('taskList')
// const taskCount  = document.getElementById('taskCount')
// const clearBtn   = document.getElementById('clearBtn')
// const filterBtns = document.querySelectorAll('.filter-btn')

// // ── Tasks Array (this stores all tasks) ─────
// let tasks = []

// // ── Add Task Function ────────────────────────
// function addTask() {

//     // 1. Get what user typed
//     const text = taskInput.value.trim()

//     // 2. If empty — do nothing
//     if (text === '') {
//         alert('Please type a task!')
//         return
//     }

//     // 3. Create a task object and push to array
//     const task = {
//         id: Date.now(),       // unique id using timestamp
//         text: text,           // the task text
//         completed: false      // not done yet
//     }
//     tasks.push(task)

//     // 4. Clear the input
//     taskInput.value = ''

//     // 5. Render tasks on screen
//     renderTasks()
// }

// // ── Render Tasks Function ────────────────────
// function renderTasks() {

//     // 1. Clear the current list
//     taskList.innerHTML = ''

//     // 2. Loop through tasks array and create HTML for each
//     tasks.forEach(function(task) {

//         // Create <li> element
//         const li = document.createElement('li')

//         // Add class
//         li.className = 'task-item'

//         // Add HTML inside the li
//         li.innerHTML = `
//             <span class="${task.completed ? 'completed' : ''}">${task.text}</span>
//             <div class="task-buttons">
//                 <button onclick="toggleTask(${task.id})">✅</button>
//                 <button onclick="deleteTask(${task.id})">🗑️</button>
//             </div>
//         `

//         // Add li to the ul
//         taskList.appendChild(li)
//     })

//     // 3. Update task count
//     const remaining = tasks.filter(t => !t.completed).length
//     taskCount.textContent = `${remaining} tasks left`
// }

// // ── Toggle Complete ──────────────────────────
// function toggleTask(id) {
//     tasks = tasks.map(function(task) {
//         if (task.id === id) {
//             task.completed = !task.completed
//         }
//         return task
//     })
//     renderTasks()
// }

// // ── Delete Task ──────────────────────────────
// function deleteTask(id) {
//     tasks = tasks.filter(function(task) {
//         return task.id !== id
//     })
//     renderTasks()
// }

// // ── Event Listeners ──────────────────────────
// addBtn.addEventListener('click', addTask)

// taskInput.addEventListener('keydown', function(event) {
//     if (event.key === 'Enter') addTask()
// })

// const tasks = ["buy milk", "go gym", "read book"];

// console.log(tasks[0]);

// tasks.push("cook food");

// console.log(tasks.length);

// tasks.forEach(function(task){
//     console.log(task);
// });

// const title = document.getElementById('myTitle');
// const text = document.getElementById('myText');

// console.log(title);
// console.log(text);

// title.textContent = "I changed this with js!";
// text.style.color = "red";

// const btn = document.getElementById('myBtn');

// btn.addEventListener('click', function ()
// {
//     title.textContent = "you clicked the button!";
//     text.style.color = "blue";
// });

// const myList = document.getElementById('myList');
// const newItem = document.createElement('li');
// newItem.textContent = "buy milk";
// myList.appendChild(newItem);

// const myList = document.getElementById('myList');
// const tasks = ["buy milk", "go gym", "read book"];

// tasks.forEach(function(task){
//     const li = document.createElement('li');
//     li.textContent = task;
//     myList.appendChild(li);
// });

const inputText = document.getElementById("inputText");
const addTaskButn = document.getElementById("addTaskButn");
const taskLists = document.getElementById("taskLists");

addTaskButn.addEventListener("click", function () {
  const userInput = inputText.value.trim();
  if (userInput === "") {
    alert("please type a task");
    return;
  }

  const li = document.createElement("li");
  const span = document.createElement("span");
  span.textContent = userInput;
  li.appendChild(span);
  
  span.addEventListener('click', function()
{
    span.classList.toggle('completed');
});
  const deleteButton = document.createElement("button");
  deleteButton.textContent = "X";
  deleteButton.addEventListener('click', function () {
    li.remove();
  });
  li.appendChild(deleteButton);

  taskLists.appendChild(li);
  
  inputText.value = "";
  
});

inputText.addEventListener('keydown', function(event) {
    if (event.key === 'Enter') {
        addTaskButn.click()
    }
})
