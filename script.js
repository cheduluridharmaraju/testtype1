let time = 120;
let timer;
let input = document.getElementById("input");
let timeDisplay = document.getElementById("time");
let wordsDisplay = document.getElementById("words");
let charsDisplay = document.getElementById("chars");

function startTest() {
    input.value = "";
    input.disabled = false;
    input.focus();
    time = 120;
    timeDisplay.innerText = time;

    timer = setInterval(updateTime, 1000);

    input.addEventListener("input", countText);
}

function updateTime() {
    time--;
    timeDisplay.innerText = time;

    if (time === 0) {
        clearInterval(timer);
        input.disabled = true;
        alert("Time's up!");
    }
}

function countText() {
    let text = input.value.trim();
    let chars = text.length;
    let words = text === "" ? 0 : text.split(/\s+/).length;

    charsDisplay.innerText = chars;
    wordsDisplay.innerText = words;
}
