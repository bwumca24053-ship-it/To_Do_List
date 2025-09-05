const API_URL = "http://localhost:5000/api/tasks";

// Load tasks from backend
async function loadTasks() {
  const res = await fetch(API_URL);
  const tasks = await res.json();

  const taskList = document.getElementById("taskList");
  taskList.innerHTML = ""; // clear list

  tasks.forEach(task => {
    const li = document.createElement("li");
    li.textContent = task.title;

    if (task.completed) {
      li.classList.add("completed");
    }

    // Toggle complete on click
    li.addEventListener("click", async () => {
      await fetch(`${API_URL}/${task._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ completed: !task.completed, title: task.title })
      });
      loadTasks();
    });

    // Delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener("click", async (e) => {
      if(confirm('Are You Sure you want to delete')){
      e.stopPropagation();
      // li.remove();
      console.log(`${API_URL}/${task._id}`);
      await fetch(`${API_URL}/${task._id}`, { method: "DELETE" });
      alert('Delete successfully')
      loadTasks();
      }
    });

    li.appendChild(deleteBtn);
    taskList.appendChild(li);
  });
}

// Add a new task
async function addTask() {
  const taskInput = document.getElementById("taskInput");
  const taskText = taskInput.value.trim();

  if (taskText === "") {
    alert("Please enter a task.");
    return;
  }

  await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title: taskText })
  });

  taskInput.value = "";
  loadTasks();
}

// Load tasks when page opens
window.onload = loadTasks;
