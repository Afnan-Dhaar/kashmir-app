let counter = 0;

function updateCounter() {
    document.getElementById("counter-display").innerText = counter;
}

function increase() {
    counter++;
    updateCounter();
}

function decrease() {
    counter--;
    updateCounter();
}

function resetCounter() {
    counter = 0;
    updateCounter();
}

