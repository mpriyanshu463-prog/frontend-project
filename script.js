document.addEventListener("DOMContentLoaded", function () {

    // New Year Countdown

    const countdown = document.getElementById("countdown");

    // New Year 2027
    const newYear = new Date("January 1, 2027 00:00:00").getTime();

    function updateCountdown() {

        const currentTime = new Date().getTime();
        const timeLeft = newYear - currentTime;

        if (timeLeft <= 0) {
            countdown.innerHTML = "🎉 Happy New Year! 🎉";
            clearInterval(countdownTimer);
            return;
        }

        const days = Math.floor(
            timeLeft / (1000 * 60 * 60 * 24)
        );

        const hours = Math.floor(
            (timeLeft / (1000 * 60 * 60)) % 24
        );

        const minutes = Math.floor(
            (timeLeft / (1000 * 60)) % 60
        );

        const seconds = Math.floor(
            (timeLeft / 1000) % 60
        );

        countdown.innerHTML =
            `${days}d ${hours}h ${minutes}m ${seconds}s`;
    }

    // Show the countdown immediately
    updateCountdown();

    // Update every second
    const countdownTimer = setInterval(updateCountdown, 1000);

    // Greeting Card
  

    const button = document.querySelector(".toggleButton");
    const greetingCard = document.getElementById("extraContent");

    button.addEventListener("click", function () {

        if (greetingCard.style.display === "block") {

            // Close the card
            greetingCard.style.display = "none";

            button.textContent =
                "🎁 Wanna Open Your Greetings Card?";

        } else {

            // Open the card
            greetingCard.style.display = "block";

            button.textContent =
                "🎄 Merry Christmas to You Too! 🎄";
        }
    });

    // Christmas Music

    const music = document.getElementById("jingle-bells");

    music.addEventListener("play", function () {
        console.log("Christmas music started 🎵");
    });

    music.addEventListener("pause", function () {
        console.log("Christmas music paused.");
    });

});