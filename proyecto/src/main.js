const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");

buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const value = btn.dataset.val;

    if (btn.id === "clear") {
      display.value = "";
      return;
    }

    if (btn.id === "equals") {
      try {
        display.value = eval(display.value);
      } catch {
        display.value = "Error";
      }
      return;
    }

    display.value += value;
  });
});

