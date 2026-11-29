/**
 * Title of Project
 * Author Name
 * 
 * HOW EMBARRASSING! I HAVE NO DESCRIPTION OF MY PROJECT!
 * PLEASE REMOVE A GRADE FROM MY WORK IF IT'S GRADED!
 */

"use strict";

let title = true;
let inGame = false;

//same as = undefined
let playerPic;

let player = {
    x: 500,
    y: 80,
    size: 0.5
}

let bkg = {
    intro: "pink",
    inGame: "blue"
}



async function preload() {

    playerPic = await loadImage("./assets/images/player.png");
}
/**
 * creates canvas
*/
async function setup() {
    createCanvas(1000, 1000)

}


/**
 * OOPS I DIDN'T DESCRIBE WHAT MY DRAW DOES!
*/
function draw() {
    drawTitle()
    drawPlayer()
    drawInGame()
}


function drawTitle() {
    if (title = true) {
        background(bkg.intro)
        push();
        textSize(50)
        fill(0)
        text("Search for the sun", width / 2, height / 2)
        pop();

    }
}

function keyPressed() {
    if (title && keyCode === 32) {
        title = false
        inGame = true

    }

    constrain(player.y, height + 10, 500)
    //move the player down
    if (inGame && keyCode === 83) {
        player.y += 60
    }
    //move the player up
    if (inGame && keyCode === 87) {
        player.y -= 60
    }
    //move the player to the right
    if (inGame && keyCode === 68) {
        player.x += 60
    }
    //move the player to the left
    if (inGame && keyCode === 65) {
        player.x -= 60
    }


}

function drawInGame() {
    if (inGame === true) {
        background(bkg.inGame)
        push();
        fill("black")
        rect(0, 0, width, 500)
        pop();
    }
    drawPlayer()

}

function drawPlayer() {
    if (inGame === true) {
        push();
        imageMode(CENTER);
        image(playerPic, player.x, height / 2 + player.y, playerPic.width * player.size, playerPic.height * player.size)
        pop();

    }

}
