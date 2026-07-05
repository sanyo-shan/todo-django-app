const BASE_URL = "http://127.0.0.1:8000";
console.log(document.body.innerHTML);
// Get All
function getTasks() {
    const table = document.getElementById("taskTable");

    fetch(`${BASE_URL}/tasks/`)
        .then(response => response.json())
        .then(data => {
            console.log(data);

            const table = document.getElementById("taskTable");
            table.innerHTML = "";
            console.log(table);

            data.forEach(task => {
                table.innerHTML += `
                    <tr>
                        <td>${task.id}</td>
                        <td>${task.title}</td>
                        <td>${task.description}</td>
                        <td>${task.is_completed}</td>
                        <td>
                            <button onclick="loadTask(${task.id}, '${task.title}', '${task.description}')">Edit</button>
                            <button onclick="deleteTask(${task.id})">Delete</button>
                        </td>
                    </tr>
                `;
            });
        });
}

// Create
function createTask() {
    fetch(`${BASE_URL}/tasks/create/`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            title: document.getElementById("title").value,
            description: document.getElementById("description").value
        })
    }).then(() => {
        getTasks();
    });
}

// Load data for update
function loadTask(id, title, description) {
    document.getElementById("taskId").value = id;
    document.getElementById("title").value = title;
    document.getElementById("description").value = description;
}

// Update
function updateTask() {
    const id = document.getElementById("taskId").value;

    fetch(`${BASE_URL}/tasks/update/${id}/`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            title: document.getElementById("title").value,
            description: document.getElementById("description").value
        })
    }).then(() => {
        getTasks();
    });
}

// Delete
function deleteTask(id) {
    fetch(`${BASE_URL}/tasks/delete/${id}/`, {
        method: "DELETE"
    }).then(() => {
        getTasks();
    });
}

// Load tasks when page opens
getTasks();

// fetch() is bridge between js frontend and django backend. 
