document.getElementById("add-btn").addEventListener("click", function () {
  let input = document.getElementById("todo-input");
  let todoText = input.value.trim();

  if (todoText === "") {
    alert("Please enter a mission!");
    return;
  }

  let li = document.createElement("li");

  let check = document.createElement("input");
  check.type = "checkbox";
  check.classList.add("check-btn");

  let span = document.createElement("span");
  span.textContent = todoText;

  let delBtn = document.createElement("button");
  delBtn.textContent = "🗑";
  delBtn.classList.add("delete-btn");

  li.appendChild(check);
  li.appendChild(span);
  li.appendChild(delBtn);

  document.getElementById("todo-list").appendChild(li);

  input.value = "";

  check.addEventListener("change", function () {
    li.classList.toggle("completed");
  });

  delBtn.addEventListener("click", function () {
    li.remove();
  });
});
