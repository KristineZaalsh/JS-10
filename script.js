function addTodo() {
    const input = document.getElementById("todoInput");
    const text = input.value.trim();
    if ( text === "") return;//Cannot enter empty text;
    todos.push(text);
      localStorage.setItem("todos", JSON.stringify(todos));
      
    input.value = "";
    loadTodo();
};

function deleteTodo(index) {
    todos.splice(index, 1); 
    
    localStorage.setItem("todos", JSON.stringify(todos));
    
    loadTodo();
};
function loadTodo() {
    const list = document.getElementById("todoList");
    list.innerHTML = "";
       todos.forEach((todo, index) => {
        const li = document.createElement("li");
        li.textContent = todo;
//
         const btn = document.createElement("button");
        btn.textContent = "delete";
        btn.style.marginLeft = "10px";
        btn.onclick = () => deleteTodo(index)
              li.appendChild(btn);
        list.appendChild(li);
    });
}
loadTodo();