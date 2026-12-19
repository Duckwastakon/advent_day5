// 1. grab the glass from the page
const magnifying_glass = document.querySelector(".magnifying-glass");
const objects = document.querySelectorAll(".object")
const stage = document.querySelector(".stage");

// 2. remember where the glass is (x and y)
let x = 0;
let y = 0;

// 3. when a key is pressed...
document.onkeydown = function (event) {
    if(!event.key.includes("Arrow")) return;
    // a. ignore keys that aren't arrows


    // b. update: change x and y
    if (event.key === "ArrowUp") y -= 2;
    if (event.key === "ArrowDown") y += 2;
    if (event.key === "ArrowLeft") x -= 2;
    if (event.key === "ArrowRight") x += 2;


    // c. limit: don't let them leave the desk

    if(x < 0) x=0;
    if(y<0) y=0;
    if(x>40) x=40;
    if(y>45) y=45;


    // d. move: put the glass at the new position
    magnifying_glass.style.left = x + "vw";
    magnifying_glass.style.top = y + "vh";

    let x_pixels = window.innerWidth * (x + 1) / 100
    let y_pixels = window.innerHeight * (y + 1) / 100
    console.log("glass: ", x_pixels, y_pixels);
    for(const obj of objects){
        console.log(obj.offsetLeft, obj.offsetTop)
        if (Math.abs(x_pixels - obj.offsetLeft) < 30 && Math.abs(y_pixels - obj.offsetTop) < 30){
            stage.classList.add("open-" + obj.id);
            obj.classList.add("big")
            new Audio("drawer_sfx.mp3").play();
        }else{
            stage.classList.remove("open-" + obj.id);
            obj.classList.remove("big")
        }
    }
};