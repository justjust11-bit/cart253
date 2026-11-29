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
    y: 540,
    size: 0.5
}

let bkg = {
    intro: "pink",
    inGame: "blue",
    green: "#00c67a"
}

const speech = [
    "It's a little boring here.",
    "I need to go somewhere else."
]

let speechIndex = 0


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

function mousePressed() {
    if (title) {
        title = false
        inGame = true

    }

    if (inGame && background(bkg.green)) {
        drawSpeech();
        if (speechIndex < speech.length - 1) {
            speechIndex++;
        }
    }


}

function drawSpeech() {

}

function keyPressed() {


    player.y = constrain(player.y, playerPic.height / 3, height)
    player.x = constrain(player.x, 0 + playerPic.width / 3, width + player.size + 20)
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
    changeScene()

}

function drawPlayer() {
    if (inGame === true) {
        push();
        imageMode(CENTER);
        image(playerPic, player.x, player.y, playerPic.width * player.size, playerPic.height * player.size)
        pop();

    }

}

function changeScene() {
    if (player.x >= width + player.size + 20) {
        player.x = 0
        bkg.inGame = bkg.green
    }
}
