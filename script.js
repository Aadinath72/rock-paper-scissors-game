const choices = document.querySelectorAll(".choice");
const userChoiceText = document.getElementById("userChoice");
const compChoiceText = document.getElementById("computerChoice");
const winnerText = document.getElementById("winner");

choices.forEach(choice => {
    choice.addEventListener("click", () => {
        let user = choice.dataset.choice;
        let comp = getComputerChoice();
        let result = getWinner(user, comp);

        userChoiceText.textContent = "You: " + user;
        compChoiceText.textContent = "Computer: " + comp;

        winnerText.textContent = "Result: " + result;

        if (result === "You Win!") {
            winnerText.style.color = "#00ff88";
        } else if (result === "Computer Wins!") {
            winnerText.style.color = "#ff4444";
        } else {
            winnerText.style.color = "#00eaff";
        }
    });
});

function getComputerChoice() {
    const options = ["rock", "paper", "scissors"];
    return options[Math.floor(Math.random() * 3)];
}

function getWinner(user, comp) {
    if (user === comp) return "It's a Tie!";
    if (
        (user === "rock" && comp === "scissors") ||
        (user === "paper" && comp === "rock") ||
        (user === "scissors" && comp === "paper")
    ) return "You Win!";
    return "Computer Wins!";
}
