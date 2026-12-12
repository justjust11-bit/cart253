/**
 * Head in the Stars
 * Justine Cormier
 * 
 * Fourth part/link of my game. 
 * Link to the beginning: https://justjust11-bit.github.io/cart253/topics/Head-In-The-Stars/gameStart/
 */

"use strict";



//array for the waves/current
let waves = [];

//array for the lilypads
let lilypads = [];

let stars = [];



let orbs = [];
let orb1 = undefined


let raft = undefined;

//game states, lose and gamewin
let beforeGame = true
let explanation = false
let inGame = false
let collided = false
let gameWon = false

let rocket = {
    x: 150,
    y: 520,
    size: 0.31
}

let player = {
    size: 0.48,
    x: 500,
    y: 540,
}

let playerPic;
let rocketPic;

let acceleration;

let bkg = {
    sky: "#de7146",
    ground: "#8e2a16",
    water: "#6b2424"
}
let lilyFill = "#091723"

const speech = [
    "It's so hot here",
    "Travelling is so much fun"
]

//-1 so it isnt there from the start
let speechIndex = -1

let rocketHere = true

async function preload() {

    playerPic = await loadImage("./assets/images/player.png")
    rocketPic = await loadImage("./assets/images/rocket_damaged.png")
}



/**
 * sets the canvas, and the wave and lilypads arrays
*/
async function setup() {
    createCanvas(1000, 1000)


    //creates the raft
    raft = createRaft(100, 500, 200, 100, 1)

    //creates the waves
    //if there are less than 12 waves, keep adding more...
    for (let i = 0; i < 12; i++)
        //.push adds the following to the array
        waves.push(createWave());

    //creates the lilypads
    //if there are less than 3 lilypads, increase the amount
    for (let i = 0; i < 3; i++) {
        //increase the amount of lilypads
        lilypads.push(createLilypad());
    }

    for (let i = 0; i < 9; i++) {
        stars.push(createStar())
    }

    //adds the orbs to the index, with their colours and letter
    orbs.push(createOrb("#3f349d", "H"))
    orbs.push(createOrb("#ab28b5", "O"))
    orbs.push(createOrb("#b72828", "M"))
    orbs.push(createOrb("#34bec5", "E"))


}

function createRaft(x, y, w, h, speed) {
    let raft = {
        x: x,
        y: y,
        w: w,
        h: h,
        speed: speed,
    }
    return raft;
}
/**
 * creates the waves variables
 */
function createWave() {

    //WAVES/CURRENT
    const waves = {


        x: random(0, width),
        y: random(370, height),
        w: random(40, 120),
        h: random(0.5, 1),
        fill: random(200, 255),
        opacity: random(100, 255),
        speed: -4,
        acceleration: random(-2, -10),

    }
    return waves; //sends this info to setup
}
/**
 * creates the lilypad variables
 */
function createLilypad() {
    //LILYPADS

    const lilies = {
        //x is at 900 so the player has a head start and sees the lilypads come forward
        //when it loops itll loop after x width
        x: random(950, width),
        y: random(370, height),
        w: random(50, 80),
        h: random(45, 80),
        fill: lilyFill,
        speed: -4,
        acceleration: random(-2, -7),
        //the cut of the lilypad (pacman)
        cutAngle: random(0, 360)
    }
    return lilies;
}
/**
 * creates the orbs (might include letters) 
*/
function createOrb(fill, text) {
    let orb = {
        //itll first spawn at the width, later ill make it spawn after
        x: width,
        y: random(370, height),
        size: 80,
        speed: -1,
        acceleration: random(-3, -7),
        fill: fill,
        text: text
    }
    return orb;
}
/**
 * draws a lake, with waves flowing up, because we are moving forwards (wave go to the left)
*/
function draw() {


    if (beforeGame) {
        background(bkg.ground)
        drawBeforeGameBkg()
        drawStars()
        drawPlayerBefore()
        drawDialogue()
        changeBkg()
    }

    if (explanation) {
        drawExplanation()

    }

    if (inGame) {
        background(bkg.water)
        drawBkg();

        drawWaves();
        moveWaves();

        drawLilypads();
        moveLilypads();

        drawOrbs();
        moveOrbs();

        drawRaft();
        moveRaft();
        drawPlayerInGame()
        keyPressed()

        checkCollision();
        drawStars()
    }

    if (collided) {
        drawGameLost();
    }
    if (gameWon) {
        drawGameWon()
    }
}

function createStar() {
    let x = random(0, width)
    let y = random(0, 300)
    let newStar = {
        x: x,
        y: y
    }
    return newStar
}

function drawStars() {

    for (let star of stars) {
        // let x = random(0, width)
        // let y = random(0, 300)
        let x = star.x
        let y = star.y
        noStroke()
        fill("white")
        rect(x, y, 10, 10)
        fill(255, 40)
        ellipse(x, y, 20)
    }

}

function moveRaft() {
    let acceleration = random(2, 6)
    //w
    if (keyCode === 87) {
        raft.y -= raft.speed + acceleration
    }
    //s
    if (keyCode === 83) {
        raft.y += raft.speed + acceleration
    }

    raft.y = constrain(raft.y, 330, height - raft.h - 20)
}

//draws the backgruond befoer the game starts
function drawBeforeGameBkg() {
    push();
    fill(bkg.sky)
    noStroke()
    rect(0, 0, width, 500)
    pop();

    if (rocketHere) {
        push();
        angleMode(DEGREES)
        rotate(-10)
        imageMode(CENTER);
        image(rocketPic, rocket.x, rocket.y, rocketPic.width * rocket.size, rocketPic.height * rocket.size)
        pop();
    }
}

//draws the player befoer the game
function drawPlayerBefore() {
    if (beforeGame === true) {
        push();
        imageMode(CENTER);
        image(playerPic, player.x, player.y, playerPic.width * player.size, playerPic.height * player.size)
        pop();

    }

}

//draws the text dialogue from the player
function drawDialogue() {
    if (beforeGame && rocketHere && player.x > 510) {
        push()
        textFont("verdana")
        fill("#ffffff")
        textSize(50)
        text(speech[0], 200, 800)
        pop();
    }
    else if (beforeGame && !rocketHere && player.x > 510) {
        push()
        textFont("verdana")
        fill("#ffffff")
        textSize(50)
        text(speech[1], 200, 800)
        pop();
    }


}

//remove the rocket to make it look like he moved areas
function changeBkg() {
    if (beforeGame && rocketHere && player.x >= width) {
        player.x = 0
        rocketHere = false
    }

    else if (beforeGame && !rocketHere && player.x >= width) {
        beforeGame = false
        explanation = true
    }

}

/**
 * draws the explanation page before he rafts
 */
function drawExplanation() {

    background("#6b1704")
    fill("white")
    textSize(60)
    text("After a nice walk,", 100, 300)
    textSize(50)
    text("You find a river with a raft", 200, 380)
    text("Be careful of lilypads obstructing the way...", 350, 650, 550)
}

/**
 * draws the ingame bkg, "shore", and the sky
 */
function drawBkg() {
    push();
    fill(bkg.sky)
    //stroke fill is the shore
    stroke(bkg.ground)
    strokeWeight(50)
    angleMode(DEGREES)
    rotate(1)
    rect(-30, -50, width + 70, 380)
    pop();
}
/**
 * draws the white lines that look like waves
 * the lines are actually ellipses, because its easier to work with than lines
 */
function drawWaves() {
    //takes the variables from waves and applies it to each individual wave
    //draws the waves
    for (let wave of waves) {
        push();
        stroke(wave.fill, wave.opacity)
        strokeWeight(3)
        fill(wave.fill, wave.opacity)
        angleMode(DEGREES)
        rotate(1)
        ellipse(wave.x, wave.y, wave.w, wave.h)
        pop();
    }

}
/**
 * moves the waves to the left, and makes them loop
 */
function moveWaves() {

    for (let wave of waves) {
        //acceleration randomizes the speed
        wave.x += wave.speed + wave.acceleration

        // if the wave goes past the width, it comes back from the right
        if (wave.x < 0 - wave.w) {
            //when the waves leave the canvas, their y,w,and h get re randomized
            wave.x = random(0, width);
            wave.y = random(370, height);
            wave.w = random(40, 120);
            wave.h = random(1, 4);
            wave.fill = random(200, 255);
            wave.opacity = random(50, 255);
            wave.x = width + wave.w;
        }
    }
}
/**
 * draws the lilypads
 */
function drawLilypads() {
    //takes the variables from lilypads and applies it to each individual lilypad
    //draws the lilypads
    for (let lilypad of lilypads) {
        push();
        stroke(lilypad.fill)
        strokeWeight(3)
        fill(lilypad.fill)
        angleMode(DEGREES)
        rotate(1)
        // ellipse(lilypad.x, lilypad.y, lilypad.w, lilypad.h)
        arc(lilypad.x, lilypad.y, lilypad.w, lilypad.h, lilypad.cutAngle, lilypad.cutAngle + 330, PIE);
        pop();
    }
}
/**
 * moves the lilypads to the left, and makes them loop
 */
function moveLilypads() {

    for (let lilypad of lilypads) {
        //makes all lilypads move, some faster than others ( because of random acceleration)
        lilypad.x += lilypad.speed + lilypad.acceleration;

        if (lilypad.x < 0 - lilypad.w) {
            //when the lilypads leave the canvas, their y,w,and h gets re randomized
            lilypad.y = random(370, height);
            lilypad.w = random(60, 80);
            lilypad.h = random(55, 80);
            //respawn them all at the same x, outside of the canvas
            lilypad.x = width + lilypad.w;
        }
    }
}
/**
 * draws the raft, and the player (for now, snowman)
 */
function drawRaft() {

    push();
    angleMode(DEGREES)
    rotate(1)
    stroke("#140a04")
    fill("#251a0d")
    rect(raft.x - 3, raft.y, raft.w + 5, raft.h + 20, 20, 20, 10, 10)
    fill("#6a583d")
    rect(raft.x, raft.y, raft.w, raft.h, 20)
    fill("#dbd3d3")
    pop();

}
function drawPlayerInGame() {
    push();
    imageMode(CENTER);
    image(playerPic, raft.x + 100, raft.y, playerPic.width * player.size, playerPic.height * player.size)
    pop();
}
/**
 * draws the lilypads
 */
function drawOrbs() {
    if (orbs.length > 0) {
        let orb = orbs[0]
        push();
        stroke(orb.fill)
        strokeWeight(3)
        fill(orb.fill)
        ellipse(orb.x, orb.y, orb.size)
        noStroke()
        fill("#ffffff")
        textSize(32)
        textAlign(CENTER, CENTER)
        text(orb.text, orb.x, orb.y)
        pop();
    }

}
/**
 * moves the orbs to the left, and makes them loop
 */
function moveOrbs() {
    if (orbs.length > 0) {
        let orb = orbs[0]
        orb.x += orb.speed + orb.acceleration;

        if (orb.x < 0 - orb.size / 2) {
            orb.y = random(370, height);
            orb.x = width + orb.size / 2;
        }
    }
}
/**
 * checks if the lilypads or orbs collided with the player raft
 */
function checkCollision() {
    const raftFrontX = raft.x + raft.w;
    const raftFrontY = raft.y + raft.h / 2;

    for (let lilypad of lilypads) {
        const d = dist(raftFrontX, raftFrontY, lilypad.x, lilypad.y)

        //if the distance between the (line at the front of the raft), and the lilypad edge is touching
        if (d < lilypad.w / 2) {
            collided = true
        }
    };

    if (orbs.length > 0) {
        let orb = orbs[0]
        const d = dist(raftFrontX, raftFrontY, orb.x, orb.y)

        if (d < orb.size / 2) {
            orbs.splice(0, 1)
            //if all orbs are collected you win the game
            if (orbs.length === 0) {
                gameWon = true
                inGame = false
            }
        }
    }

}
function drawGameLost() {
    push()
    fill("white")
    textSize(50)
    text("You lost BOOOOOO", width / 2, 200)
    raft.x -= 4
    pop();

}
function drawGameWon() {
    background("#57385d")
    push();
    fill("white")
    textSize(40)
    text("Maybe it was a mirage, maybe it was something else", 100, 150, 700)
    textSize(60)
    textAlign(CENTER, CENTER)
    text("The collected orbs spelled:", width / 2, 380)
    pop()

    push();
    noStroke()
    fill("#883b18")
    ellipse(500, 700, 500)
    fill("#5a3a3a")
    textSize(100)
    textAlign(CENTER, CENTER)
    text("HOME", width / 2, 700)
    pop();

}
/**
 * sends the player to the last prototype (protect cirlce)
 */
function mousePressed() {
    if (explanation) {
        inGame = true
    }

    else if (gameWon) {
        window.location.href =
            "https://justjust11-bit.github.io/cart253/topics/Head-In-The-Stars/protect-circle/";
    }
}

/**
 * player movement
 */
function keyPressed() {

    if (beforeGame) {
        player.y = constrain(player.y, height / 2, height)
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

        changeBkg()
    }
}

