display=""
let input = "";
let btns = document.querySelectorAll(".calculator-btn");
Array.from(btns).forEach((btn) => {
  btn.addEventListener("click", (e) => {
    target = e.target.innerHTML.trim();
})
})