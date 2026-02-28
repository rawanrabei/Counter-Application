let num = document.querySelector(".counter");
let increment = document.querySelector(".increment");
let decrement = document.querySelector(".decrement");
let btnAdd = document.querySelector(".add");
let initialCount = document.querySelector(".initialCountInput");
let emptyInput = document.querySelector(".emptyInput");

increment.addEventListener("click", () => {
  num.innerHTML = parseInt(num.innerHTML) + 1;
});

decrement.addEventListener("click", () => {
  num.innerHTML = parseInt(num.innerHTML) - 1;
});

initialCount.addEventListener("input", (e) => {
  btnAdd.addEventListener("click", () => {
    if (e.target.value === "") {
      emptyInput.innerHTML = "Please enter a number";
    } else {
      num.innerHTML = e.target.value;
      emptyInput.innerHTML = `<button class="resetBtn py-3 px-4 rounded-2 bg-warning text-white border-0">Reset</button>`;
    }
  });
});

document.addEventListener("click", (e) => {
  if (e.target.classList.contains("resetBtn")) {
    initialCount.value = "";
    emptyInput.innerHTML = "";
  }
});
