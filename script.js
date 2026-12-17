const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const list = document.getElementById("todo-list");
const count = document.getElementById("todo-count");

function updateCount() {
  const total = list.children.length;
  if (total === 0) {
    count.textContent = "No tasks yet. Add one above.";
  } else {
    count.textContent = total + " task(s) left. Click a task to remove it.";
  }
}

form.addEventListener("submit", function (event) {
  event.preventDefault();
  const text = input.value.trim();
  if (text === "") {
    return;
  }
  const item = document.createElement("li");
  item.textContent = text;
  item.style.cursor = "pointer";
  item.addEventListener("click", function () {
    item.remove();
    updateCount();
  });
  list.appendChild(item);
  input.value = "";
  updateCount();
});

updateCount();

const layerText = {
  front: "Front end: HTML, CSS and JavaScript run in the browser and show the user the page.",
  back: "Back end: server code receives requests, applies the rules and sends back a response.",
  db: "Database: stores data such as users and orders so it is kept between visits."
};

document.querySelectorAll(".layer-btn").forEach(function (button) {
  button.addEventListener("click", function () {
    document.getElementById("layer-text").textContent = layerText[button.dataset.layer];
  });
});