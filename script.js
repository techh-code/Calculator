const display = document.getElementById("display");
const historylist = document.getElementById("history");

function appendValue(value) {
  display.value += value;
}

function clearDisplay() {
  display.value = "";
}

function deleteNumber() {
  display.value = display.value.slice(0, -1);
}

function calculate() {
  try {
    const expression = display.value;
    if (!/^[0-9+\-*/().%\s]+$/.test(expression)) {
      throw new Error("Invalid input");
    }
    const result = Function('" use strict"; return (' + expression + ")")();
    if (!Number.isFinite(result)) {
      throw new Error("Invalid calculation");
    }
    addHistory(expression + "=" + result);
    display.value = result;
  } catch (error) {
    display.value = "Error";
  }
}


function addHistory(value) {

    const li = document.createElement("li");

    li.textContent = value;

    historyList.appendChild(li);

}

function clearHistory() {

    historyList.innerHTML = "";

}
