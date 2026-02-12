function play(userChoice) {
  const choices = ["Rock", "Paper", "Scissors"];
  const computerChoice = choices[Math.floor(Math.random() * 3)];

  document.getElementById("user").innerText =
    "You chose: " + userChoice;

  document.getElementById("computer").innerText =
    "Computer chose: " + computerChoice;

  let result = "";

  if (userChoice === computerChoice) {
    result = "🤝 It's a Draw!";
  } else if (
    (userChoice === "Rock" && computerChoice === "Scissors") ||
    (userChoice === "Paper" && computerChoice === "Rock") ||
    (userChoice === "Scissors" && computerChoice === "Paper")
  ) {
    result = "🎉 You Win!";
  } else {
    result = "😢 You Lose!";
  }

  document.getElementById("winner").innerText = result;
}
