/**
 * Head in the Stars
 * Justine Cormier
 * 
 * Head in the Stars is a game that is made up of 4 different minigames. You play as an alien in space, 
 * wandering somewhat aimlessly across a planet or two. To progress the story, you need to win each mini game.
 * Use WASD to move around, and CLICK (I cannot stress this enough) CLICK whenever you don't know what to do.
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
    intro: "#150101",
    inGame: "blue",
    green: "#004fce"
}

const speech = [
    "It's a little boring here.",
    "I need to go elsewhere."
]

//-1 so it isnt there from the start
let speechIndex = -1

//to control when the speech text gets displayed
let dialogue = false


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
    if (title) {
        background(bkg.intro)
        push();
        noStroke()
        textSize(50)
        textFont("verdana")
        fill("#a04000")
        ellipse(700, 500, 500)
        fill("white")
        text("Final prototype", 70, 500)
        text("By Justine Cormier", 450, 790)
        textSize(20)
        text("Use WASD to move, and click when needed", 70, 550, 400)
        pop();

    }
}

function mousePressed() {
    if (title) {
        title = false
        inGame = true

    }

    if (inGame && dialogue && speechIndex < speech.length - 1) {
        speechIndex++;
    } else if (inGame && dialogue && speechIndex >= speech.length - 1) {
        //link to prototype telescope
        window.location.href =
            "https://justjust11-bit.github.io/cart253/topics/FINAL-PROTOTYPE/telescope/";
    }
}


/**
 * moves the player using WASD
 */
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

        if (dialogue && speechIndex >= 0) {
            drawSpeech();
        }
        drawStars()
        drawPlayer()
        changeScene()
    }

}
//draws the stars that look like pixel art
function drawStars() {
    randomSeed(7)

    for (let i = 0; i < 12; i++) {
        let x = random(0, width)
        let y = random(0, 450)
        noStroke()
        fill("white")
        rect(x, y, 10, 10)
        fill(255, 40)
        ellipse(x, y, 20)
    }

}
/**
 * draws the black alien
 */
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
        dialogue = true
    }


}


function drawSpeech() {
    push()
    textFont("verdana")
    fill("#ffffff")
    textSize(50)
    text(speech[speechIndex], 200, height / 2)
    pop()
}

