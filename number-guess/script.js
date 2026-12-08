const answer = Math.floor(Math.random()*100)+1;
console.log(answer);

const button = document.getElementById("button");
button.addEventListener("click", function(){
    const guessInput = document.getElementById("guess");
    const message = document.getElementById("message");
    if (guessInput.value == answer){
        message.textContent = "Congratulations! You guessed the correct number!";
    } else if (guessInput.value < answer){
        message.textContent = "The answer is Higher! Try again!";
    } else if (guessInput.value > answer){
        message.textContent = "The answer is Lower! Try again!";
    } else {
        message.textContent = "Please enter a valid number!";
    }
    
});