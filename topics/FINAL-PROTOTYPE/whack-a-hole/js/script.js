/**
 * Title of Project
 * Author Name
 * 
 * https://p5js.org/reference/p5/createInput/
*/
"use strict";

let hole = undefined;
let holes = []

let points = 0

//seconds that passed
let sec = undefined

//for strokeweight
let outlineSize = 10

let strokeFill = "#261f1f"

let board = []

let beforeGame = true
let inGame = false;
let gameLost = false;
let gameWon = false;

let buttonsPressed = 0;

let player = {
    x: 50,
    y: 520,
    size: 0.5
}

let playerPic;
let rocketPic;

let rocket = {
    x: 700,
    y: 520,
    size: 0.35
}


// let holeBlack = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]

let colors = [
    "#c0d38e",
    "#9ebacc",
    "#b6c7e1",
    "#cd0909",
    "#000000",
    "#c0d38e",
    "#9ebacc",
    "#b6c7e1",
    "#c0d38e",
    "#9ebacc",
    "#b6c7e1",



]

// let holeFill = colors[0];


let bkg = {
    before: "#000000",
    grey: "#262626",
    black: "black",
    won: "blue",
    lost: "red",
    white: "#ffffff"
}

let panel = {
    fill: "#2c2828",
    stroke: "#000000"
}



async function preload() {

    rocketPic = await loadImage("./assets/images/rocket.png")
    playerPic = await loadImage("./assets/images/player.png")
}

/**
 * creates the canvas
*/
async function setup() {
    createCanvas(1000, 1000)

    createHoles()

    await preload();



}

function createHole(x, y, size, gap) {
    let hole = {
        x: x,
        y: y,
        size: size,
        gap: gap,
        fill: colors[4]
    }

    startTimer(hole)

    return hole
}

function startTimer(hole) {


    setTimeout(() => {
        hole.fill = random(colors);
        setTimeout(() => {
            hole.fill = colors[4];
            //randomize the size for the individual circles
            hole.size = random(50, 140)
            hole.y = random(0, height)
            hole.x = random(0, width)

            //restarts the function over and over
            startTimer(hole)
        }, random(1000, 2000)); //time colored

    },
        // if (hole.fill === "white") {
        //     hole.y += 1
        // }
        // else
        random(3000, 4000)); //time black
}

function createHoles() {

    let x = 200 // restart from x = 200 when starting a new line
    let y = 400
    let size = 80
    let gap = 150


    // use two for loops to fill the board
    for (let i = 0; i < 4; i++) {
        // create a new line
        let row = []
        // add the line to the board
        board.push(row)
        y = 400 + i * gap

        for (let j = 0; j < 5; j++) {
            x = 200 + j * gap

            holes.push(createHole(x, y, size, gap, colors[4]))
        }
    }
}

/**
 * draws the holes
*/
async function draw() {
    drawBeforeGame()
    drawInGame()


}

function drawBeforeGame() {
    if (beforeGame === true) {
        background(bkg.before)
        noStroke()
        fill("#6300aa")
        rect(0, 500, width, 500)

        push();
        imageMode(CENTER);
        image(playerPic, player.x, player.y, playerPic.width * player.size, playerPic.height * player.size)
        pop();

        push();
        imageMode(CENTER);
        image(rocketPic, rocket.x, rocket.y, rocketPic.width * rocket.size, rocketPic.height * rocket.size)
        pop();
    }
}

function drawInGame() {
    if (inGame === true) {
        background(bkg.grey)

        push();
        textSize(50)
        fill("white")
        text("Reach 1010 points", width / 2, 100)
        pop();
        timePassed()

        drawPanel()
        drawHoles()
        drawPoints()
        startTimer()



    }
}

/**
 * time passed
 */

function timePassed() {

    let sec = millis()

    if (sec > 3000) {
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

function drawHoles() {

    //got help from michael for this part
    console.log(holes)
    for (let hole of holes) {
        push();
        // strokeWeight(outlineSize)
        noStroke()
        // stroke(strokeFill)
        fill(hole.fill)
        ellipse(hole.x, hole.y, hole.size)
        pop()

    }
}

function mousePressed() {

    if (beforeGame) {
        beforeGame = false
        inGame = true
    }


    for (let hole of holes) {

        let d = dist(mouseX, mouseY, hole.x, hole.y)
        if (d < hole.size / 2) {
            //if the hole is the golden one
            if (hole.fill === colors[0]) {
                // hole.size += 100
                hole.fill = "white"
                hole.y += 500//switch it back to a black colour, so the player cant click
                //really fast twice and get double or triple points
                holes.splice
            }

            //if the hole is the brown one
            else if (hole.fill === colors[1] || hole.fill === colors[2]) {
                points += 2
                // hole.size -= 100
                strokeFill = "pink"
                hole.fill = colors[4]
                hole.size -= 40
                buttonsPressed += 1
            }

            //if the hole is the red one
            else if (hole.fill === colors[3]) {
                drawGameLost()
                inGame = false
                gameLost = true

            }


        }

    }
}

function drawPoints() {

    push()
    fill("white")
    textSize(100)
    text(points, 200, 200)
    pop();



}

function drawGameLost() {
    background("red")
    textSize(100)
    fill("white")
    text("Emergency evacuation complete", 250, 350, 500, 500)
    textSize(40)
    text("refresh to retry", 450, 850)
}


function drawGameWon() {
    background("blue")
    textSize(100)
    fill("white")
    text("you won", width / 2, height / 2)
}







