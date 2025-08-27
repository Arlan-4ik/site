// Модальные окна
const openBtns = document.querySelectorAll<HTMLButtonElement>(".open-modal");
const closeBtns = document.querySelectorAll<HTMLButtonElement>(".close");
const modals = document.querySelectorAll<HTMLDivElement>(".modal");

openBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    const modalId = btn.getAttribute("data-modal");
    const modal = document.getElementById(modalId!);
    modal?.classList.add("active");
  });
});

closeBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    btn.closest(".modal")?.classList.remove("active");
  });
});

// Инпут + список
const input = document.getElementById("userInput") as HTMLInputElement;
const addBtn = document.getElementById("addBtn") as HTMLButtonElement;
const list = document.getElementById("messagesList") as HTMLUListElement;

addBtn.addEventListener("click", () => {
  if (input.value.trim() !== "") {
    const li = document.createElement("li");
    li.textContent = input.value;
    li.className = "p-2 bg-gray-100 rounded-xl mb-2 border";
    list.appendChild(li);
    input.value = "";
  }
});
