console.log("Name: Ulpan Omirbekkyzy");
console.log("Group: IT-2402");
alert("Hello, JavaScript World!");

let name = "Ulpan";
let age = 18;
let isStudent = true;

let num1 = 10;
let num2 = 5;

console.log("Addition:", num1 + num2);
console.log("Subtraction:", num1 - num2);
console.log("Multiplication:", num1 * num2);
console.log("Division:", num1 / num2);

let result = "Hello! My name is " + name + " and I am " + age + " years old.";
console.log(result);
const textParagraph = document.getElementById('text');
const changeTextBtn = document.getElementById('changeTextBtn');

changeTextBtn.addEventListener('click', () => {
  textParagraph.textContent = 'Text was changed';
});

const colorBox = document.getElementById('colorBox');
const changeColorBtn = document.getElementById('changeColorBtn');
const changeFontBtn = document.getElementById('changeFontBtn');

changeColorBtn.addEventListener('click', () => {
  const colors = ['lightcoral', 'lightgreen', 'lightblue', 'plum', 'khaki'];
  const randomColor = colors[Math.floor(Math.random() * colors.length)];
  colorBox.style.backgroundColor = randomColor;
});

changeFontBtn.addEventListener('click', () => {
  const sizes = ['14px', '18px', '22px', '26px'];
  const randomSize = sizes[Math.floor(Math.random() * sizes.length)];
  colorBox.style.fontSize = randomSize;
});

const addItemBtn = document.getElementById('addItemBtn');
const removeItemBtn = document.getElementById('removeItemBtn');
const itemList = document.getElementById('itemList');

addItemBtn.addEventListener('click', () => {
  const newItem = document.createElement('li');
  const count = itemList.children.length + 1;
  newItem.textContent = `Item ${count}`;
  itemList.appendChild(newItem);
});

removeItemBtn.addEventListener('click', () => {
  if (itemList.lastChild) {
    itemList.removeChild(itemList.lastChild);
  }
});

const hoverBox = document.getElementById("hoverBox");

hoverBox.addEventListener("mouseover", () => {
  hoverBox.style.backgroundColor = "lightgreen";
  hoverBox.textContent = "Mouse is over me!";
});

hoverBox.addEventListener("mouseout", () => {
  hoverBox.style.backgroundColor = "lightblue";
  hoverBox.textContent = "Hover over me";
});

const liveInput = document.getElementById("liveInput");
const inputDisplay = document.getElementById("inputDisplay");

liveInput.addEventListener("keyup", () => {
  inputDisplay.textContent = `You typed: ${liveInput.value}`;
});

const form = document.getElementById("userForm");
const nameField = document.getElementById("nameField");
const emailField = document.getElementById("emailField");
const passwordField = document.getElementById("passwordField");
const errorMsg = document.getElementById("errorMsg");

form.addEventListener("submit", (event) => {
  errorMsg.textContent = ""; 

  if (!nameField.value || !emailField.value || !passwordField.value) {
    event.preventDefault(); 
    errorMsg.textContent = "Please fill in all fields before submitting.";
  } else {
    alert("Form submitted successfully!");
  }
});
let tasks = [];

const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');

addTaskBtn.addEventListener('click', addTask);
taskInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') addTask();
});

function addTask() {
  const text = taskInput.value.trim();
  if (text === '') return;

  tasks.push({ text, completed: false });
  taskInput.value = '';
  renderTasks();
}

function renderTasks() {
  taskList.innerHTML = '';
  tasks.forEach((task, index) => {
    const li = document.createElement('li');

    const span = document.createElement('span');
    span.textContent = task.text;
    if (task.completed) {
      span.style.textDecoration = 'line-through';
      span.style.color = 'gray';
    }

    span.addEventListener('click', () => {
      task.completed = !task.completed;
      renderTasks();
    });

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Удалить';
    deleteBtn.style.marginLeft = '10px';
    deleteBtn.addEventListener('click', () => {
      tasks.splice(index, 1);
      renderTasks();
    });

    li.appendChild(span);
    li.appendChild(deleteBtn);
    taskList.appendChild(li);
  });
}