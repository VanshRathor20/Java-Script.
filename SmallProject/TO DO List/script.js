const inputBox = document.querySelector("#inputBox");
const addBtn = document.querySelector("#addBtn");
const todoList = document.querySelector("#todoList");

let editElement = null;

addBtn.addEventListener("click", () => {
  const inputText = inputBox.value.trim();
  if (inputText.length == "") {
    alert("Write Something !!");
    return;
  }
  //agar update mode h
  if (editElement) {
    editElement.querySelector("p").innerHTML = inputText;
    editElement = null;
    addBtn.innerHTML = "Add";
    inputBox.value = "";
    return;
  }

  //normal add mode
  const list = document.createElement("li");
  const p = document.createElement("p");
  p.innerHTML = inputText;
  list.appendChild(p);

  todoList.appendChild(list);
  console.log("ho gaya add");
  inputBox.value = "";

  // delete button
  const deleteBtn = document.createElement("button");
  deleteBtn.innerText = "Remove";
  deleteBtn.classList.add("btn", "deleteBtn");
  list.appendChild(deleteBtn);

  //remove item using delete button
  deleteBtn.addEventListener("click", () => {
    // if (e.target.innerHTML === "Remove") {
    //   todoList.removeChild(e.target.parentElement);
    // }
    list.remove();
  });

  //edit button
  const editBtn = document.createElement("button");
  editBtn.innerText = "Edit";
  editBtn.classList.add("btn", "editBtn");
  list.appendChild(editBtn);

  //edit item using edit button
  editBtn.addEventListener("click", () => {
    // if (e.target.innerHTML === "Edit") {
    //   inputBox.value = e.target.previousElementSibling.innerHTML;
    //   inputBox.focus();
    //   editElement=list;
    //   addBtn.innerHTML = "Update";
    // }
    inputBox.value = p.innerText;
    inputBox.focus();
    addBtn.innerHTML = "Update";
    editElement = list;
  });
  todoList.appendChild(list);
  inputBox.value = "";
});
