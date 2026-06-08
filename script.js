const items = [
    "選項一",
    "選項二",
    "選項三",
    "選項四",
    "選項五"
];

const tickSound = new Audio("sounds/tick.mp3");
const dingSound = new Audio("sounds/ding.mp3");

const result = document.getElementById("result");
const drawButton = document.getElementById("drawButton");

drawButton.addEventListener("click", function () {

    drawButton.disabled = true;
    drawButton.textContent = "抽取中";
    result.textContent = "抽取中...";

    let speed = 50;
    let count = 0;
    const maxCount = 25;

    function roll() {
        const randomIndex = Math.floor(Math.random() * items.length);
        result.textContent = items[randomIndex];

        tickSound.currentTime = 0;
        tickSound.cloneNode().play();

        count++;
        speed += 15;

        if (count < maxCount) {
            setTimeout(roll, speed);
        } else {
            const finalIndex = Math.floor(Math.random() * items.length);
            result.textContent = items[finalIndex];

            dingSound.play();

            drawButton.disabled = false;
            drawButton.textContent = "再次抽取";
        }
    }

    setTimeout(roll, speed);

});