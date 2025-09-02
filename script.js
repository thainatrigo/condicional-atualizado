function addTask() {
    const taskInput = document.getElementById("taskinput");
    const taskText = taskInput.value.trim();
 
    if (taskText === "") {
        alert("Por favor, digite uma tarefa...");
        return;
    }
 
    const li = document.createElement("li");
    li.textContent = taskText;
 
    li.addEventListener("click", function () {
        li.classList.toggle("completed");
    });
 
    const removeButton = document.createElement('button');
    removeButton.classList.add("remove-btn");
 
    const trashIcon = document.createElement('img');
    trashIcon.src = "img/lixeira.png";
    trashIcon.alt = "Remover";
    trashIcon.classList.add("trash-icon");
 
    removeButton.appendChild(trashIcon);
 
    removeButton.addEventListener("click", function (e) {
        e.stopPropagation();
        li.remove();
    });
 
    li.appendChild(removeButton);
 
    const taskList = document.getElementById('taskList');
    taskList.appendChild(li);
 
    taskInput.value = "";
}
