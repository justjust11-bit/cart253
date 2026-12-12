/**
 * Head in the Stars
 * Justine Cormier
 * 
 * Third part/link of my game. 
 * Link to the beginning: https://justjust11-bit.github.io/cart253/topics/Head-In-The-Stars/gameStart/
 
 * ref used: https://p5js.org/reference/p5/createInput/
*/
"use strict";

//array for all the holes (when they will be created)
let holes = []

//so millis can start after explanation and not beginning of the game start
let gameStartTime;

//for strokeweight
let outlineSize = 10

//panel board button array
let board = []

//all different game states
let beforeGame = true
let explanation = false
let inGame = false;
let gameLost = false;
let gameWon = false;

//counter for the buttons pressed by the user
let buttonsPressed = 0;

//player image size and placement
let player = {
    x: 40,
    y: 750,
    size: 0.5
}

//rocket image size and placement
let rocket = {
    x: 700,
    y: 520,
    size: 0.35
}

//imported images (mine)
let playerPic;
let rocketPic;


//the possibilities of colours to be turned into when "coloured"
//i made many black to make it seem like some are not turning on,
//but they are technically considered to be coloured, and will later
//turn back to black (making them have a long time being black)
let colors = [
    "#ddd500",
    "#04da00",
    "#cc00d3",
    "#cd0909",
    "#000000",
    "#000000",
    "#000000",
    "#000000",
    "#000000",
    "#ddd500",
    "#04da00",
    "#cc00d3",
    "#cd0909",
    "#ddd500",
    "#04da00",
]

//different background colours
let bkg = {
    before: "#000000",
    grey: "#262626",
    black: "black",
    lost: "red",
}

//button panel board colours
let panel = {
    fill: "#2c2828",
    stroke: "#000000"
}


//loads the images of rocket and player/imports them
async function preload() {
    rocketPic = await loadImage("./assets/images/rocket.png")
    playerPic = await loadImage("./assets/images/player.png")
}

/**
 * creates the canvas, holes, and awaits preload
*/
async function setup() {
    createCanvas(1000, 1000)
    createHoles()
    await preload();
}

/**
 * creates the holes (which will then be buttons when their
 * colours change)
 */
function createHole(x, y, size, gap) {
    let hole = {
        x: x,
        y: y,
        size: size,
        gap: gap,
        //arbitrarily fourth, but made to be black
        fill: colors[4]
    }
    return hole
}

/**
 * sets amount of time where the circles are buttons
 * (how long theyre coloured) and how long are they holes (black)
 * later in the code i make them clickable or unclickable based
 * on their colours
 */
function startTimer(hole) {

    setTimeout(() => {
        //changes the holes to a random colour after a set amount of time
        //(check below for time coloured)
        hole.fill = random(colors);
        setTimeout(() => {
            //resets the holes to their default colour (holes, unclickable)
            //set amount of time is lower
            hole.fill = colors[4];
            //randomize the size for the individual circles
            hole.size = random(50, 140)
            hole.y = random(0, height)
            hole.x = random(0, width)

            //restarts the timer / restarts the function over and over
            startTimer(hole)
        }, random(500, 4000)); //time colored
    }, random(1000, 3000)); //time black
}

/**
 * creates the holes
 */
function createHoles() {
    let x = 200 // restart from x = 200 when starting a new line
    let y = 400
    let size = 80
    let gap = 150
    // use two for loops to fill the board
    //4 rows
    for (let i = 0; i < 4; i++) {
        // create a new line
        let row = []
        // add the line to the board
        board.push(row)
        y = 400 + i * gap
        // 5 columns
        for (let j = 0; j < 5; j++) {
            x = 200 + j * gap
            //creates the holes
            holes.push(createHole(x, y, size, gap, colors[4]))
        }
    }
}

/**
 * draws the holes, and all states
*/
async function draw() {
    drawBeforeGame()
    drawExplanation()
    drawInGame()
    if (gameWon) {
        drawGameWon()
    }
}

/**
 * draws before game, purple ground, player, starry sky and rocket
 */
function drawBeforeGame() {
    if (beforeGame === true) {
        background(bkg.before)
        //draw the stars
        drawStars()
        noStroke()
        fill("#6300aa")
        rect(0, 500, width, 500)
        //rocket (behind the player)
        push();
        imageMode(CENTER);
        image(rocketPic, rocket.x, rocket.y, rocketPic.width * rocket.size, rocketPic.height * rocket.size)
        pop();
        //player, in the forefront
        push();
        imageMode(CENTER);
        image(playerPic, player.x, player.y, playerPic.width * player.size, playerPic.height * player.size)
        pop();
    }
}

/**
 * draws the stars before game
 */
function drawStars() {
    randomSeed(19)
    for (let i = 0; i < 25; i++) {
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
 * draws the instructions before the game starts.
 * the bkg is the starry sky with drawstars
 */
function drawExplanation() {
    if (explanation) {
        background(bkg.black)
        drawStars()
        push();
        textSize(50)
        textFont("verdana")
        fill("white")
        text("To reach your destination, press every lit button", 100, 300, 700, 1000)
        textSize(40)
        text("Except for the red ones", 440, 750)
        pop();
    }
}

/**
 * draws ingame (button panel, buttons, commencing takeoff text)
 */
function drawInGame() {
    if (inGame) {
        background(bkg.grey)
        drawPanel()
        drawHoles()
        drawButtonsPressed()
        timePassed()
        startTimer()

        push();
        textSize(70)
        fill(255, 100, 100, 40)
        textStyle(BOLD)
        textFont("verdana")
        text("COMMENCING TAKEOFF", 50, 120)
        pop();
    }
}

/**
 * time passed, so after a few seconds the screen goes black, and we only see whats glowing
 * kind of like what i imagine happens when a rocket takes off
 */

function timePassed() {
    if (gameStartTime === undefined) {
        gameStartTime = millis()
    }

    if (millis() - gameStartTime > 2500) {
        bkg.grey = colors[4]
        panel.fill = colors[4]
    }
}

/**
 * draws the button panel (square behind the buttons)
 */
function drawPanel() {
    push();
    stroke(panel.stroke)
    fill(panel.fill)
    strokeWeight(50)
    rect(100, 300, 800, 650)
    pop();
}

/**
 * draws the holes
 */
function drawHoles() {
    for (let hole of holes) {
        push();
        noStroke()
        fill(hole.fill)
        ellipse(hole.x, hole.y, hole.size)
        pop()
    }
}

/**
 * if mouse is pressed before game the explanations state happens, if in explanation, 
 * ingame starts, and if you won the game, you get sent to the next link
 * --clicking also selects holes. coloured ones are considered as clicked. red ones
 * trigger evacuation/game over, and black ones do nothing
 */
function mousePressed() {

    if (beforeGame) {
        beforeGame = false
        explanation = true
    }

    else if (explanation) {
        explanation = false
        inGame = true

        for (let hole of holes) {
            startTimer(hole)
        }
    }

    else if (gameWon) {
        window.location.href =
            "https://justjust11-bit.github.io/cart253/topics/Head-In-The-Stars/rafting/";
    }

    // deciding what the effect of each hole fill does

    for (let i = 0; i < holes.length; i++) {
        let hole = holes[i]
        let d = dist(mouseX, mouseY, hole.x, hole.y)
        if (d >= hole.size / 2) {
            continue
        }
        //if theyre black do nothing
        if (hole.fill === colors[4]) {
            return
        }
        //if theyre red game over
        if (hole.fill === colors[3]) {
            drawGameLost()
            inGame = false
            gameLost = true
            return
        }
        //if theyre any other color, remove it and increase the counter buttonspressed
        buttonsPressed += 1
        holes.splice(i, 1)
        if (holes.length === 0) {
            inGame = false
            gameWon = true
        }
        return
    }
}

/**
 * move the player
 */
function keyPressed() {
    player.y = constrain(player.y, playerPic.height / 3, height - 20)
    player.x = constrain(player.x, 0 + playerPic.width / 3, width + player.size - 20)
    //move the player down
    if (beforeGame && keyCode === 83) {
        player.y += 60
    }
    //move the player up
    if (beforeGame && keyCode === 87) {
        player.y -= 60
    }
    //move the player to the right
    if (beforeGame && keyCode === 68) {
        player.x += 60
    }
    //move the player to the left
    if (beforeGame && keyCode === 65) {
        player.x -= 60
    }
}

/**
 * displays how many buttons were pressed, and how many are needed (20) 
 */
function drawButtonsPressed() {
    push()
    fill(255, 100)
    textSize(50)
    textFont("verdana")
    textStyle(BOLD)
    text(buttonsPressed + " / 2 0", 100, 230)
    pop();
}

/**
 * draws the game over screen (red screen with white text)
 */
function drawGameLost() {
    background("red")
    textSize(100)
    fill("white")
    text("Emergency evacuation complete", 250, 300, 500, 500)
    textSize(40)
    text("refresh to retry", 450, 800)
}
/**
 * draws the game won screen
 * youre going through space and stars are going by really fast wooohooo
 */
function drawGameWon() {
    background("black")
    textSize(100)
    fill("white")
    text("WOOOOOhooooo", 100, height / 2)
    for (let i = 0; i < 25; i++) {
        let x = random(0, width)
        let y = random(0, height)
        noStroke()
        fill("white")
        rect(x, y, 10, 10)
        fill(255, 40)
        ellipse(x, y, 20)
    }
}