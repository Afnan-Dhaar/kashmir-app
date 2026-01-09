function rollDiceApp() {
    const resultEl = document.getElementById("dice-result");
    const statusEl = document.getElementById("dice-status");
    const btn = document.getElementById("dice-roll-btn");

    btn.disabled = true;
    statusEl.textContent = "Rolling...";
    statusEl.style.color = "#d97706";
    resultEl.textContent = "🤔";
    resultEl.style.transform = "scale(0.9)";

    setTimeout(() => {
        const roll = Math.floor(Math.random() * 6) + 1;

        resultEl.textContent = roll;
        resultEl.style.transform = "scale(1.2)";
        statusEl.textContent = "Rolled: " + roll;
        statusEl.style.color = "#16a34a";

        btn.disabled = false;

        setTimeout(() => {
            resultEl.style.transform = "scale(1)";
        }, 250);

    }, 1200);
}
