let player = document.getElementById("player");
let computer = document.getElementById("computer");
let winOrLose = document.getElementById("winOrLose");
let gameButton = document.querySelectorAll(".button");

const items = ["Rock", "Paper", "Scissor"];


function computerSelected() {
    gameButton.forEach(button => {
        button.addEventListener("click", () => {
            let rand = Math.floor(Math.random() * 3);
            let saved = items[rand];
            computer.textContent = "Computer: " + saved;  
            let btn = button.dataset.value;
            player.textContent = "Player : " + btn;
            if (saved === btn) {
                winOrLose.textContent = "Draw";
            }
            else if (saved.length == 4 && btn.length == 5) {
                winOrLose.style.backgroundColor = "lightGreen";
                winOrLose.style.width = "fit-content";
                winOrLose.style.textAlign = "center";
                winOrLose.style.margin = "auto";
                winOrLose.textContent = "Hurray!!🎉🎈you won";
                winOrLose.style.borderRadius = "5px";
            }
            else if (saved.length == 4 && btn.length == 7) {
                winOrLose.textContent = "You Lose";
            }
            else if (saved.length == 5 && btn.length == 4) {
                winOrLose.textContent = "You Lose";
            }
            else if (saved.length == 5 && btn.length == 7) {
                winOrLose.textContent = "You Win";
                winOrLose.style.backgroundColor = "lightGreen";
                winOrLose.style.width = "fit-content";
                winOrLose.style.textAlign = "center";
                winOrLose.style.margin = "auto";
                winOrLose.textContent = "Hurray!!🎉🎈you won";
                winOrLose.style.borderRadius = "5px";
            }
            else if (saved.length == 7 && btn.length == 5) {
                winOrLose.textContent = "You Lose";
            }
            else {
                winOrLose.textContent = "You Win";
                winOrLose.style.backgroundColor = "lightGreen";
                winOrLose.style.width = "fit-content";
                winOrLose.style.textAlign = "center";
                winOrLose.style.margin = "auto";
                winOrLose.textContent = "Hurray!!🎉🎈you won";
                winOrLose.style.borderRadius = "5px";
            }
        })

    })
}

computerSelected();