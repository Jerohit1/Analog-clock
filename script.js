function updateClock() {
    const time = new Date();

    const hr = time.getHours();
    const min = time.getMinutes();
    const sec = time.getSeconds();

    if (sec === 0) {
      totalSeconds += 60;
    }


    const hrAngle = (hr % 12) * 30 + (min / 60) * 30;
    const minAngle = min * 6;
    const secAngle = sec * 6;

    const hrHand = document.querySelector(`.hand.hour`);
    const minHand = document.querySelector(`.hand.minute`);
    const secHand = document.querySelector(`.hand.second`);

    if (hrHand && minHand && secHand) {
        hrHand.style.transform = `rotate(${hrAngle}deg)`;
        minHand.style.transform = `rotate(${minAngle}deg)`;
        secHand.style.transform = `rotate(${secAngle}deg)`;
    }
}

updateClock();
setInterval(updateClock, 1000);
