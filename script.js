const userHand = document.getElementById("userHand");
const computerHand = document.getElementById("computerHand");
const statusText = document.getElementById("status");

const choices = {
    rock: "✊",
    paper: "✋",
    scissors: "✌"
};

document.querySelectorAll(".choices button").forEach(button => {
    button.addEventListener("click", () => {
        play(button.dataset.choice);
    });
});

function play(userChoice) {
    statusText.innerText = "Rock... Paper... Scissors!";

    // Start shaking
    userHand.classList.add("shake");
    computerHand.classList.add("shake");

    setTimeout(() => {
        userHand.classList.remove("shake");
        computerHand.classList.remove("shake");

        const computerChoice = getComputerChoice();

        userHand.innerText = choices[userChoice];
        computerHand.innerText = choices[computerChoice];

        showResult(userChoice, computerChoice);
    }, 1000);
}

function getComputerChoice() {
    const keys = Object.keys(choices);
    return keys[Math.floor(Math.random() * 3)];
}

function showResult(user, computer) {
    if (user === computer) {
        statusText.innerText = "It's a Draw 😐";
    } else if (
        (user === "rock" && computer === "scissors") ||
        (user === "paper" && computer === "rock") ||
        (user === "scissors" && computer === "paper")
    ) {
        statusText.innerText = "You Win 🎉";
    } else {
        statusText.innerText = "You Lose 😢";
    }
}
