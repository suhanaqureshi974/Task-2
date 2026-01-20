const display = document.getElementById("display");
const history = document.getElementById("history");
const buttons = document.querySelectorAll(".glass");
const toggle = document.getElementById("themeToggle");
const sound = document.getElementById("clickSound");

/* BUTTON CLICKS */
buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    sound.currentTime = 0;
    sound.volume = 0.15;
    sound.play();
    handle(btn.innerText);
  });
});

/* CALCULATOR LOGIC */
function handle(value) {
  if (value === "AC") {
    display.value = "";
    history.innerText = "";
  }
  else if (value === "DEL") {
    display.value = display.value.slice(0, -1);
  }
  else if (value === "=") {
    try {
      history.innerText = display.value;
      display.value = eval(
        display.value
          .replace(/×/g,"*")
          .replace(/÷/g,"/")
          .replace(/−/g,"-")
      );
    } catch {
      display.value = "Error";
    }
  } else {
    display.value += value;
  }
}

/* THEME TOGGLE */
toggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  document.body.classList.toggle("light");
});

/* KEYBOARD SUPPORT */
document.addEventListener("keydown", e => {
  if (!isNaN(e.key) || e.key === ".") display.value += e.key;
  if (e.key === "+") display.value += "+";
  if (e.key === "-") display.value += "−";
  if (e.key === "*") display.value += "×";
  if (e.key === "/") display.value += "÷";
  if (e.key === "Enter") handle("=");
  if (e.key === "Backspace") handle("DEL");
  if (e.key === "Escape") handle("AC");
});
  const bulbBtn = document.querySelector('.bulb-btn');
  const body = document.body;

  bulbBtn.addEventListener('click', () => {
    // This toggles the .dark-mode class on and off
    body.classList.toggle('dark-mode');
  });
