/**
 * Title of Project
 * Author Name
 * 
 * HOW EMBARRASSING! I HAVE NO DESCRIPTION OF MY PROJECT!
 * PLEASE REMOVE A GRADE FROM MY WORK IF IT'S GRADED!
 */

"use strict";

let beforeGame = false
let playing = true

let bkg = {
    dark: "#070931",
    bright: "white",
    lost: "#6b0000"
}

const duck = {
    x: 50,
    y: 500,
    size: 50,
    speed: null,
    maxSpeed: 2,
    acceleration: null,
    progression: 0,
    previousX: 50
}


let userCircle = {
    x: undefined,
    y: undefined,
    size: 200
}

let moving = true
let lost = false
let won = false
//start at -1 because the duck isnt moving so its detected as you lost once
let timesLost = -1

let playerPic;
let firePic;

let player = {
    x: 320,
    y: 840,
    size: 0.5
}

let fire = {
    x: 500,
    y: 840,
    size: 1
}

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


async function preload() {
    playerPic = await loadImage("./assets/images/player.png");
    firePic = await loadImage("./assets/images/fire.png");
}
/**
 * OH LOOK I DIDN'T DESCRIBE SETUP!!
*/
async function setup() {

    duck.acceleration = createVector(0, 0)
    duck.speed = createVector(0, 0)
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
        background(bkg.dark)
        noStroke();

        drawCircle();
        drawMovingCircle();
        moveDuck();

        userCircle.x = mouseX
        userCircle.y = mouseY

        checkIfInside();
        timesFailed();
        checkWin();
    }

    if (won) {
        drawGameOver()
    }


}

/**
 * draws the stars that look like pixel art
 * */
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
    if (beforeGame === true) {
        push();
        imageMode(CENTER);
        image(playerPic, player.x, player.y, playerPic.width * player.size, playerPic.height * player.size)
        pop();

    }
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
/**
 * draws the user circle
 */
function drawCircle() {

    fill(bkg.bright)
    ellipse(userCircle.x, userCircle.y, userCircle.size);
}

function drawMovingCircle() {

    push();
    fill("orange");
    ellipse(duck.x, duck.y, duck.size);
    pop();

}

function moveDuck() {
    if (moving) {
        duck.acceleration = createVector(random(-1, 1.2), random(-1, 1))
        duck.acceleration = createVector(random(-2, 4), random(-1, 1))


        duck.speed.add(duck.acceleration)

        duck.speed.x = constrain(duck.speed.x, 0, 2)
        duck.speed.y = constrain(duck.speed.y, -3, 3)

        if (duck.y > height - duck.size / 2 || duck.y < 0 + duck.size / 2) {
            duck.speed.y *= -1
        }

        duck.previousX = duck.x
        duck.x += duck.speed.x
        duck.y += duck.speed.y
    }

}


function timesFailed() {

    duck.progression += duck.x - duck.previousX

    push();
    fill("white")
    textSize(50)
    text("Failed attempts: " + timesLost, 150, 150)
    pop();

}

// checks if the duck is inside the user circle
function checkIfInside() {

    //calculate the distance between the circles centers
    const d = dist(userCircle.x, userCircle.y, duck.x, duck.y)
    const threshold = (userCircle.size - duck.size) / 2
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

        duck.x = 50
        duck.previousX = duck.x
        duck.y = 500
        timesLost += 1
    }
}

function drawGameOver() {
    background("blue")

}

/**
 * checks if passed through canvas and displays winning message
 */
function checkWin() {
    if (duck.x > width) {
        won = true
        playing = false
    }
}

function mousePressed() {
    if (beforeGame) {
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
// function keyPressed() {

//     if (beforeGame) {
//         player.y = constrain(player.y, playerPic.height / 3, height)
//         player.x = constrain(player.x, 0 + playerPic.width / 3, width + player.size + 20)
//         //move the player down
//         if (keyCode === 83) {
//             player.y += 60
//         }
//         //move the player up
//         if (keyCode === 87) {
//             player.y -= 60
//         }
//         //move the player to the right
//         if (keyCode === 68) {
//             player.x += 60
//         }
//         //move the player to the left
//         if (keyCode === 65) {
//             player.x -= 60
//         }
//     }
// }