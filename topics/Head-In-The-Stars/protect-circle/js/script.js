/**
 * Head in the Stars
 * Justine Cormier
 * 
 * Fifth and last part/link of my game. 
 * Link to the beginning: https://justjust11-bit.github.io/cart253/topics/Head-In-The-Stars/gameStart/
 */

"use strict";



let bkg = {
    inGame: "#300505",
    bright: "white",
    lost: "#6b0000",
    sky: "#2a0808"
}

const yolk = {
    x: 50,
    y: 500,
    size: 50,
    speed: null,
    maxSpeed: 2,
    acceleration: null,
    progression: 0,
    previousX: 50
}


let eggWhite = {
    x: undefined,
    y: undefined,
    size: 200
}

let moving = true

//game states
let beforeGame = false
let playing = false
let lost = false
let won = true
let playerCloseUp = true

//start at -1 because the yolk isnt moving so its detected as you lost once
let timesLost = -1

let playerPic;
let firePic;
let panPic;

//imported images info
let player = {
    x: 320,
    y: 840,
    size: 0.5
}

//imported images info
let fire = {
    x: 500,
    y: 840,
    size: 1
}

//imported images info
let pan = {
    x: 500,
    y: 540,
    size: 1.5
}


//speech when you first start the beforegame
const speech = [
    "It's peaceful",
    "It's nice being alone",
    "",
    "I'm a little hungry",
    "Oh.",
    "I have an egg in my pocket",
    "",
    "I just",
    "Really hate breaking the yolk",
    "",
]
//-1 so it isnt there from the start
let speechIndex = -1


//speech after you won the game
const closeUpSpeech = [
    "Oh",
    "I think I lost the keys to my rocket"
]

//-1 so it isnt there from the start
let closeUpSpeechIndex = -1


async function preload() {
    playerPic = await loadImage("./assets/images/player.png");
    firePic = await loadImage("./assets/images/fire.png");
    panPic = await loadImage("./assets/images/pan.png");
}
/**
 * OH LOOK I DIDN'T DESCRIBE SETUP!!
*/
async function setup() {

    yolk.acceleration = createVector(0, 0)
    yolk.speed = createVector(0, 0)
}


/**
 * OOPS I DIDN'T DESCRIBE WHAT MY DRAW DOES!
*/
function draw() {
    createCanvas(1000, 1000)

    if (beforeGame) {
        background("#2a0808")
        drawStars()
        drawBeforeGame()
        drawPlayer()
        drawText()
    }

    if (playing) {
        background(bkg.inGame)
        noStroke();

        drawInGame()
        drawEggWhite();
        drawMovingCircle();
        moveYolk();

        eggWhite.x = mouseX
        eggWhite.y = mouseY

        checkIfInside();
        timesFailed();
        checkWin();
    }

    if (won) {
        if (playerCloseUp) {
            drawPlayerCloseUp()
        } else {
            drawGameOver()
        }
    }


}

/**
 * draws the stars that look like pixel art
 * */
function drawStars() {
    randomSeed(7)

    for (let i = 0; i < 22; i++) {
        let x = random(0, width)
        let y = random(0, height)
        noStroke()
        fill("white")
        rect(x, y, 10, 10)
        fill(255, 40)
        ellipse(x, y, 20)
    }

}
/**
 * draw the scene before the game starts
 */
function drawBeforeGame() {
    //ground
    push()
    noStroke()
    fill("#1c0404")
    rect(0, height / 2, width, height)
    pop()

    //fire
    push();
    imageMode(CENTER);
    image(firePic, fire.x, fire.y, firePic.width * fire.size, firePic.height * fire.size)
    pop();

    //fire glow
    push();
    fill(200, 200, 0, 20)
    ellipse(fire.x, fire.y - 30, 380, 330)
    pop();

}

/**
 * draws the black alien
 */
function drawPlayer() {
    push();
    imageMode(CENTER);
    image(playerPic, player.x, player.y, playerPic.width * player.size, playerPic.height * player.size)
    pop();
}

/**
 * draws the text the player dialogue
 */

function drawText() {
    push()
    textFont("verdana")
    fill("#ffffff")
    textSize(50)
    text(speech[speechIndex], 200, height / 2)
    pop()
}

//IN GAME AND THEREON

function drawInGame() {
    //circle in the back (like a fire light)
    push();
    fill(100, 100, 0, 30)
    ellipse(width / 2, height / 2, 600)
    pop();

    //pan
    push();
    imageMode(CENTER);
    image(panPic, mouseX + 50, mouseY + 50, panPic.width * pan.size, panPic.height * pan.size)
    pop();


}


/**
 * draws the user circle
 */
function drawEggWhite() {
    push();
    fill("#a9e4f3")
    ellipse(eggWhite.x, eggWhite.y, eggWhite.size);
    pop();
}

function drawMovingCircle() {

    push();
    fill("#b06464");
    ellipse(yolk.x, yolk.y, yolk.size);
    pop();

}

function moveYolk() {
    if (moving) {
        yolk.acceleration = createVector(random(-1, 1.2), random(-1, 1))
        yolk.acceleration = createVector(random(-2, 4), random(-1, 1))


        yolk.speed.add(yolk.acceleration)

        yolk.speed.x = constrain(yolk.speed.x, 0, 2)
        yolk.speed.y = constrain(yolk.speed.y, -3, 3)

        if (yolk.y > height - yolk.size / 2 || yolk.y < 0 + yolk.size / 2) {
            yolk.speed.y *= -1
        }

        yolk.previousX = yolk.x
        yolk.x += yolk.speed.x
        yolk.y += yolk.speed.y
    }

}


function timesFailed() {

    yolk.progression += yolk.x - yolk.previousX

    push();
    fill("white")
    textSize(50)
    text("Failed attempts: " + timesLost, 150, 150)
    pop();

}

// checks if the yolk is inside the user circle
function checkIfInside() {

    //calculate the distance between the circles centers
    const d = dist(eggWhite.x, eggWhite.y, yolk.x, yolk.y)
    const threshold = (eggWhite.size - yolk.size) / 2
    push()
    fill(color(255, 255, 255))
    if (d > threshold) {
        if (!lost) {
            moving = false
            lost = true

            gameOver()
        }
    } else {
        moving = true
        lost = false
    }
    pop()
}

function gameOver() {

    if (lost === true && moving === false) {

        yolk.x = 50
        yolk.previousX = yolk.x
        yolk.y = 500
        timesLost += 1
    }
}

function drawGameOver() {
    background("#2a0808")
    drawStars()
    drawBeforeGame()
    drawPlayer()

}

function drawPlayerCloseUp() {
    background(bkg.sky)
    drawStars()

    push();
    imageMode(CENTER);
    image(playerPic, width / 2, 800, playerPic.width * 2.55, playerPic.height * 2.55)
    pop();

    if (closeUpSpeechIndex >= 0) {
        push();
        fill("white");
        textFont("verdana")
        textSize(60);
        text(closeUpSpeech[closeUpSpeechIndex], 100, 150, 800);
        pop();
    }
}

/**
 * checks if passed through canvas and displays winning message
 */
function checkWin() {
    if (yolk.x > width) {
        won = true
        playing = false
    }
}

function mousePressed() {
    if (playerCloseUp) {
        if (closeUpSpeechIndex < closeUpSpeech.length - 1) {
            closeUpSpeechIndex++;
        }
    }
    else if (beforeGame) {
        if (speechIndex < speech.length - 1) {
            speechIndex++;
        }
        else {
            beforeGame = false
            playing = true
        }
    }
}

// /**
//  * moves the player using WASD
//  */
function keyPressed() {

    if (won) {
        player.y = constrain(player.y, playerPic.height / 3, height)
        player.x = constrain(player.x, 0 + playerPic.width / 3, width + player.size + 20)
        //move the player down
        if (keyCode === 83) {
            player.y += 60
        }
        //move the player up
        if (keyCode === 87) {
            player.y -= 60
        }
        //move the player to the right
        if (keyCode === 68) {
            player.x += 60
        }
        //move the player to the left
        if (keyCode === 65) {
            player.x -= 60
        }

        if (player.x > width) {
            playerCloseUp = true
        }
    }
}