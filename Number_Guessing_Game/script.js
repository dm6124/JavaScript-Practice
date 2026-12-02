const minimum = 1;
const maximum = 100;
const random = Math.floor(Math.random() * (maximum - minimum + 1) + minimum)
console.log(random)
let running = true
let attempt = 0;

while (running) {
    let number = Number(window.prompt("Guess the Number😊"))

    if (isNaN(number) || number < minimum || number > maximum) {
        window.alert(`Enter the Valid Number Attempt Number : ${attempt++}`)

    }
    else {

        attempt++

        if(random == number){
            window.alert(`Cograts you guessed the number right ${random} in ${attempt} Attempts `)
            running = false

        }
        else if (random > number){
            window.alert(`Too Low ${attempt}`)

        }
        else{

            window.alert(`Too High ${attempt}`)
        }

    }
}