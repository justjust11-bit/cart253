/**
 * Head in the Stars
 * Justine Cormier
 * 
 * Head in the Stars is a game that is made up of 4 different minigames. You play as an alien in space, 
 * wandering somewhat aimlessly across a planet or two. There are slight narrative elements that 
 * join the mini games together. To progress the story, you need to win each mini game.
 * 
 * Use WASD to move around, and CLICK (I cannot stress this enough) CLICK whenever you don't 
 * know what to do.
 * 
 */

"use strict";
//game states
let title = true;
let instructions = false;
let inGame = false;

//same as = undefined
let playerPic;

let player = {
    x: 500,
    y: 540,
    size: 0.5
}

//background colours
let bkg = {
    intro: "#150101",
    //the bkg is blue, but since i have a rect that is black, it LOOKS like the sky is black
    inGame: "blue",
    green: "#004fce"
}

//dialogue 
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
 * draws ingame, the title, the instructions, the player, 
*/
function draw() {
    drawTitle()
    drawInstructions()
    drawPlayer()
    drawInGame()
}

/**
 * draws the title screen
 */
function drawTitle() {
    if (title) {
        background(bkg.intro)
        push();
        noStroke()
        textSize(65)
        textFont("verdana")
        fill("#a04000")
        ellipse(700, 500, 500)
        fill("white")
        text("Head in the Stars", 60, 530)
        textSize(50)
        text("By Justine Cormier", 450, 880)
        textSize(30)
        text("Final project for CART253", 550, 950)
        pop();

        push()
        fill(200, 15)
        textFont("verdana")
        textStyle(BOLD)
        textSize(100)
        text("Head in the Stars", 10, 200)
        pop()

    }
}

/**
 * draws the instructions screen between the title and the game
 */
function drawInstructions() {
    if (instructions) {
        background(bkg.intro)
        push();
        textFont("verdana")
        textAlign(CENTER, CENTER)
        fill("white")
        textSize(40)
        text("Use WASD to move around", 150, height / 2 - 50, 700)
        text("CLICK (very important) whenever you don't know what to do", 150, height / 2 + 100, 700)
        pop();
    }
}

/**
 * pressing your mouse changes the screen from title to instructions, from instructions to ingame,
 * makes the dialogue progress, and
 * links you to the second prototype link
 */
function mousePressed() {
    //brings you to the instructions
    if (title) {
        title = false
        instructions = true
    }

    else if (instructions) {
        //brings you ingame
        instructions = false
        inGame = true
    }

    //if you are past the width of the canvas and it loops around once, then the text can appear, and then 
    //sends you to the second prototype
    if (inGame && dialogue && speechIndex < speech.length - 1) {
        speechIndex++;
    } else if (inGame && dialogue && speechIndex >= speech.length - 1) {
        //link to prototype telescope
        window.location.href =
            "https://justjust11-bit.github.io/cart253/topics/Head-In-The-Stars/telescope/";
    }
}


/**
 * moves the player using WASD
 */
function keyPressed() {
    player.y = constrain(player.y, playerPic.height / 3, height)
    player.x = constrain(player.x, 0 + playerPic.width / 3, width + player.size + 20)
    //move the player down S
    if (inGame && keyCode === 83) {
        player.y += 60
    }
    //move the player up W
    if (inGame && keyCode === 87) {
        player.y -= 60
    }
    //move the player to the right D
    if (inGame && keyCode === 68) {
        player.x += 60
    }
    //move the player to the left A
    if (inGame && keyCode === 65) {
        player.x -= 60
    }
}

/**
 * draws the game after the title screen
 */
function drawInGame() {
    if (inGame === true) {
        background(bkg.inGame)
        push();
        fill("black")
        //the rect is the sky
        rect(0, 0, width, 500)
        pop();

        //draws the speech
        if (dialogue && speechIndex >= 0) {
            drawSpeech();
        }
        drawStars()
        drawPlayer()
        changeScene()
    }

}
/**
 * draws the stars that look like pixel art
 */
function drawStars() {
    randomSeed(7)

    for (let i = 0; i < 12; i++) {
        let x = random(0, width)
        let y = random(0, 450)
        noStroke()
        fill("white")
        rect(x, y, 10, 10)
        //lowered opacity ellipse to give the stars a shining effect
        fill(255, 40)
        ellipse(x, y, 20)
    }

}
/**
 * draws the black alien (player)
 */
function drawPlayer() {
    if (inGame === true) {
        push();
        imageMode(CENTER);
        image(playerPic, player.x, player.y, playerPic.width * player.size, playerPic.height * player.size)
        pop();
    }
}

/**
 * if the player goes past the width of the canvas once, the floor changes colours slightly,
 * and the player is sent back to 0, to make it loop
 */
function changeScene() {
    if (player.x >= width + player.size + 20) {
        player.x = 0
        //it says bkg green but its just another shade of blue 
        bkg.inGame = bkg.green
        dialogue = true
    }
}

/**
 * draws the text that the alien is saying/thinking
 * the text fits nicely between the ground and the sky, almost looking like its
 *  sitting on the ground
 */
function drawSpeech() {
    push()
    textFont("verdana")
    fill("#ffffff")
    textSize(50)
    text(speech[speechIndex], 200, height / 2)
    pop()
}

