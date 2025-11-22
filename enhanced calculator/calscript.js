let buttons = document.querySelectorAll(".calculator-btn");
let displayValue = ""; // backend calculator screen
let userdisplay = "" // user (front end screen)

Array.from(buttons).forEach((button) => {
  button.addEventListener("click", (e) => {
    target = e.target.innerHTML.trim();
    action = button.dataset.action;
    input = document.querySelector("input");

    if (action == "calculate") {
      displayValue = eval(displayValue);
      input.value = displayValue;
    } else if (action == "clear-all") {
      displayValue = "";
      userdisplay = ""
      input.value = userdisplay;
    } else if (action == "percentage") {
      displayValue = displayValue / 100;
      userdisplay = userdisplay + '%'
      input.value = userdisplay;
    } else if (action == "clear") {
      displayValue = displayValue.slice(0, -1); // slice keep element from 0 to second last
      userdisplay = userdisplay.slice(0, -1); 
      input.value = userdisplay;
    } else if (action == "divide") {
      displayValue = displayValue + "/";
      userdisplay = userdisplay + '÷'
      input.value = userdisplay;
    } else if (action == "multiply") {
      //  console.log(displayValue); display value is what happend in backend (that's why we update input.value = displayvalue)
      //   console.log(input.value); input.value is what user see
      displayValue = displayValue + "*";
      userdisplay = userdisplay + 'x'
      input.value = userdisplay;
      // console.log(displayValue);
      // console.log(input.value);
      //  console.log(displayValue);
      //  console.log(input.value);
    } else {
      displayValue = displayValue + target;
      userdisplay = userdisplay + target;
      input.value = userdisplay;
    }
  });
});
