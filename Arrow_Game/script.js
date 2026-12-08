let x = 0;
let y = 0;
const moveAmount = 10;

let box1 = document.getElementById("mybox");

document.addEventListener("keydown", e=>{
    box1.style.backgroundColor = "red"
    box1.textContent = "😮";
})

document.addEventListener("keyup", e=>{
    box1.style.backgroundColor = "lightblue"
    box1.textContent = "😂";
})

document.addEventListener("keydown",e=>{
    if(e.key.startsWith("Arrow")){
        switch(e.key){
            case "ArrowUp":
                y-=moveAmount;
                break;
            case "ArrowDown":
                y+=moveAmount;
                break;
            case "Arrowleft":
                x-=moveAmount;
                break;
            case "ArrowRight":
                x+=moveAmount;
                break;
        }
        box1.style.top = `${y}px`;
        box1.style.left = `${x}px`;
    }
})