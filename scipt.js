function addTask() {

    let taskInput = document.getElementById("taskInput");
    let taskText = taskInput.value;

    if(taskText === ""){
        alert("Please enter a task");
        return;
    }

    let li = document.createElement("li");

    li.innerHTML =
        taskText +
        " <button onclick='completeTask(this)'>Done</button>" +
        " <button onclick='deleteTask(this)'>Delete</button>";

    document.getElementById("taskList").appendChild(li);

    taskInput.value = "";
}

function deleteTask(button){
    button.parentElement.remove();
}

function completeTask(button){
    button.parentElement.style.textDecoration = "line-through";
}