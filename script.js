let todoInput=document.getElementById("todoInput");
let addBtn=document.getElementById("addBtn");
let todoContainer=document.getElementById("todoContainer");
let counter=document.getElementById("counter");
let allBtn=document.getElementById("all");
let pendingBtn=document.getElementById("pending");
let completedBtn=document.getElementById("completed");
let clearCompleted=document.getElementById("clearCompleted");

getTodosToLocalStorage();
addBtn.addEventListener("click",()=>{
    if(todoInput.value.trim()==="") return;

    createTodo(todoInput.value,false);
    todoInput.value="";
    saveTodosToLocalStorage();
    updateCounter();
});
todoInput.addEventListener("keydown",(e)=>{
    if(e.key==="Enter"){
        addBtn.click();
    }
});
todoContainer.addEventListener("click",(e)=>{
    if(e.target.innerText==="Delete"){
        if(confirm("Are you sure want to do delete thid todo ? ")){
            e.target.parentElement.remove();
            saveTodosToLocalStorage();
            updateCounter();
        }
    }
    else if(e.target.innerText==="Edit"){
        let span=e.target.previousElementSibling;
        let input=document.createElement("input");
        input.type="text";
        input.value=span.innerText;

        e.target.dataset.oldText=span.innerText;
        e.target.innerText="Save";

        span.parentElement.replaceChild(input,span);
        input.focus();
    }
    else if(e.target.innerText==="Save"){
        let input=e.target.previousElementSibling;
        let span=document.createElement("span");
        if(input.value.trim()===""){
            span.innerText=e.target.dataset.oldText;
        }else{
            span.innerText=input.value;
        }
        input.parentElement.replaceChild(span,input);
        e.target.innerText="Edit";
        saveTodosToLocalStorage();
        updateCounter();
    }
    if(e.target.type==="checkbox"){
        let span=e.target.nextElementSibling;
        span.classList.toggle("completed",e.target.checked);
        saveTodosToLocalStorage();
        updateCounter();
    }
});
function createTodo(text,completed){
    let div=document.createElement("div");

    let checkbox=document.createElement("input");
    checkbox.type="checkbox";
    checkbox.checked=completed;

    let span=document.createElement("span");
    span.innerText=text;
    if(completed) span.classList.add("completed");

    let editBtn=document.createElement("button");
    editBtn.innerText="Edit";
    editBtn.classList.add("editBtn");

    let delBtn=document.createElement("button");
    delBtn.innerText="Delete";


    div.append(checkbox,span,editBtn,delBtn);
    todoContainer.appendChild(div);
    delBtn.classList.add("deleteBtn");
}

function saveTodosToLocalStorage(){
    let todos=[];
    for(let div of todoContainer.children){
        let checkbox=div.querySelector('input[type="checkbox"]');
        let span=div.querySelector("span");

        todos.push({
            text:span.innerText,
            completed:checkbox.checked
        });
    }
    localStorage.setItem("todos",JSON.stringify(todos));
}
function getTodosToLocalStorage(){
    let storedTodos=localStorage.getItem("todos");
    if(!storedTodos) return;

    let todos=JSON.parse(storedTodos);
    todos.forEach(todo=>{
        createTodo(todo.text,todo.completed);
    });
    updateCounter();
}
    
function updateCounter(){
    let completed=0;
    let pending=0;
    let count=0;
    let todoDivs=todoContainer.children;
    for(let div of todoDivs){
        count++;
        let checkbox=div.querySelector('input[type="checkbox"]');
        if(checkbox.checked){
            completed ++;
        }else{
            pending ++;
        }
    }
    counter.innerText=`All:${count} | Completed:${completed} | Pending:${pending}`;
}
pendingBtn.addEventListener("click",(e)=>{
    let todoDivs=todoContainer.children;
    for(let div of todoDivs){
        let checkbox=div.querySelector('input[type="checkbox"]');
        if(checkbox.checked){
            div.style.display="none";
        }else{
            div.style.display="block";
        }
    }

});
completedBtn.addEventListener("click",(e)=>{
   let todoDivs=todoContainer.children;
    for(let div of todoDivs){
        let checkbox=div.querySelector('input[type="checkbox"]');
        if(checkbox.checked){
            div.style.display="block";
        }else{
            div.style.display="none";
        }
    }
});
allBtn.addEventListener("click",(e)=>{
let todoDivs=todoContainer.children;
for(let div of todoDivs){
    div.style.display="block";
}
});
clearCompleted.addEventListener("click",(e)=>{
    if(confirm("Are you sure want to do delete Completed tasks?")){
        let todoDivs=[...todoContainer.children];
        for(let div of todoDivs){
            let checkbox=div.querySelector('input[type="checkbox"]');
            if(checkbox.checked){
                div.remove();
            }
        }
        saveTodosToLocalStorage();
        updateCounter();

    }
    
});