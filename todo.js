function addTask() {
  let input = document.getElementById("task").value;
  if (input === "") {
    alert("Please enter a task");
    return;
  } else {
    let taskli = document.createElement("li");
    taskli.innerText = input;
    let tasklist = document.getElementById("tasklist");
    tasklist.appendChild(taskli);
    
    let deletebutton = document.createElement("button");
    deletebutton.innerText = "Delete";
    deletebutton.onclick = function() {
      tasklist.removeChild(taskli);
    };
    taskli.appendChild(deletebutton);
    let markbutton = document.createElement("button");
    markbutton.innerText = "Mark as Done";
    taskli.appendChild(markbutton);
    markbutton.onclick = function() {
      taskli.classList.toggle("markdone");
    }


  }
}
