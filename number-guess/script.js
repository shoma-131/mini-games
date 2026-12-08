const answer = Math.floor(Math.random()*100)+1;

const button = document.getElementById("button");
button.addEventListener("click", function(){
    const guessInput = document.getElementById("guess");
    const message = document.getElementById("message");
    const guess = Number(guessInput.value);
    if (guessInput.value === "" || isNaN(guess)) {
        message.textContent = "Please enter a valid number!";
    } else if (guess === answer) {
        message.textContent = "Congratulations! You guessed the correct number!";
    } else if (guess < answer) {
        message.textContent = "The answer is Higher! Try again!";
    } else if (guess > answer) {
        message.textContent = "The answer is Lower! Try again!";
    }
});
const resetButton = document.getElementById("reset");
resetButton.addEventListener("click", function(){
    const guessInput = document.getElementById("guess");
    const message = document.getElementById("message");
    guessInput.value = "";
    message.textContent = "";
    answer = Math.floor(Math.random()*100)+1;
});