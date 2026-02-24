function rollDice() {
    const dice = document.getElementById("dice");

    // 1. Add the shake animation class
    dice.classList.add("shake");

    // 2. Wait for the animation (500ms) then change the number
    setTimeout(() => {
        // Generate random number between 1 and 6
        // Math.random() gives 0 to 0.999
        // Multiplying by 6 gives 0 to 5.999
        // Math.floor rounds it down to 0-5
        // Adding 1 makes it 1 to 6
        const randomNumber = Math.floor(Math.random() * 6) + 1;
        
        dice.innerText = randomNumber;
        
        // Remove the shake class so we can use it again next click
        dice.classList.remove("shake");
    }, 500);
}