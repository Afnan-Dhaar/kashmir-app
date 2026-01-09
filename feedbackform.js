document.getElementById("feedback-form").addEventListener("submit", function () {
    document.getElementById("feedback-success").style.display = "block";

    setTimeout(() => {
        document.getElementById("fb-name").value = "";
        document.getElementById("fb-email").value = "";
        document.getElementById("fb-message").value = "";
    }, 1000);

    setTimeout(() => {
        document.getElementById("feedback-success").style.display = "none";
    }, 3000);
});

