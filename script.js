
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

document.addEventListener("DOMContentLoaded", loadTasks);

addTaskBtn.addEventListener("click", () => {
  const task = taskInput.value.trim();
  if (task !== "") {
    addTask(task);
    saveTask(task);
    taskInput.value = "";
  }
});

function addTask(task) {
  const li = document.createElement("li");
  li.textContent = task;

  const delBtn = document.createElement("button");
  delBtn.textContent = "❌";
  delBtn.onclick = () => {
    li.remove();
    removeTask(task);
  };

  li.appendChild(delBtn);
  taskList.appendChild(li);
}

function saveTask(task) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.push(task);
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.forEach(task => addTask(task));
}

function removeTask(task) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks = tasks.filter(t => t !== task);
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

const products = [
  { name: "Laptop", category: "electronics", price: 900, rating: 4.5 },
  { name: "Shirt", category: "clothing", price: 30, rating: 4.0 },
  { name: "Phone", category: "electronics", price: 600, rating: 4.7 },
  { name: "Jeans", category: "clothing", price: 60, rating: 4.2 }
];

const categoryFilter = document.getElementById("categoryFilter");
const priceFilter = document.getElementById("priceFilter");
const sortProducts = document.getElementById("sortProducts");
const productList = document.getElementById("productList");

function displayProducts(list) {
  productList.innerHTML = "";
  list.forEach(p => {
    const div = document.createElement("div");
    div.className = "product";
    div.innerHTML = `<h4>${p.name}</h4><p>$${p.price}</p><p>⭐ ${p.rating}</p>`;
    productList.appendChild(div);
  });
}

function filterAndSort() {
  let filtered = products.filter(p => {
    if (categoryFilter.value !== "all" && p.category !== categoryFilter.value) return false;
    if (priceFilter.value === "low" && p.price >= 50) return false;
    if (priceFilter.value === "high" && p.price < 50) return false;
    return true;
  });

  if (sortProducts.value === "rating") {
    filtered.sort((a, b) => b.rating - a.rating);
  } else if (sortProducts.value === "price") {
    filtered.sort((a, b) => a.price - b.price);
  }

  displayProducts(filtered);
}

categoryFilter.addEventListener("change", filterAndSort);
priceFilter.addEventListener("change", filterAndSort);
sortProducts.addEventListener("change", filterAndSort);

displayProducts(products);


function showSection(sectionId) {
  const sections = document.querySelectorAll("section");
  sections.forEach(sec => sec.classList.add("hidden"));
  document.getElementById(sectionId).classList.remove("hidden");
}
