let digitalClockInterval;

function startDigitalClock() {
    if (digitalClockInterval) clearInterval(digitalClockInterval);
    
    function updateDigital() {
        const now = new Date();
        document.getElementById("digital-time").innerText = now.toLocaleTimeString();
    }
    updateDigital();
    digitalClockInterval = setInterval(updateDigital, 1000);
}

let analogClockInterval;

function startAnalogClock() {
    if (analogClockInterval) clearInterval(analogClockInterval);
    
    function updateClock() {
        const now = new Date();
        const seconds = now.getSeconds();
        const minutes = now.getMinutes();
        const hours = now.getHours();

        const secDeg = seconds * 6;
        const minDeg = minutes * 6 + seconds * 0.1;
        const hourDeg = (hours % 12) * 30 + minutes * 0.5;

        document.getElementById("second-hand").style.transform =
            `translateX(-50%) rotate(${secDeg}deg)`;

        document.getElementById("minute-hand").style.transform =
            `translateX(-50%) rotate(${minDeg}deg)`;

        document.getElementById("hour-hand").style.transform =
            `translateX(-50%) rotate(${hourDeg}deg)`;
    }

    updateClock();
    analogClockInterval = setInterval(updateClock, 1000);
}

