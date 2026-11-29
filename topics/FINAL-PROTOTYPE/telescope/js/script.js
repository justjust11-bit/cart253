/**
 * Title of Project
 * Author Name
 * 
 * HOW EMBARRASSING! I HAVE NO DESCRIPTION OF MY PROJECT!
 * PLEASE REMOVE A GRADE FROM MY WORK IF IT'S GRADED!
 */

"use strict";


let beginning = true
let telescope = false;



//images imported
let starrySkyPic = undefined
let playerPic = undefined

let player = {
    x: 500,
    y: 540,
    size: 0.5
}


//preloads the photos
async function preload() {

    starrySkyPic = await loadImage("./assets/images/sky_planets.png")
    playerPic = await loadImage("./assets/images/player.png");
}


/**
 * OH LOOK I DIDN'T DESCRIBE SETUP!!
*/
async function setup() {
    createCanvas(1000, 610)

    await preload();


}


/**
 * OOPS I DIDN'T DESCRIBE WHAT MY DRAW DOES!
*/
async function draw() {
    background("black")

    drawBeginningScreen();
    drawTelescopeScreen();

}


function drawBeginningScreen() {
    if (beginning) {
        drawStars()
        //ground
        push();
        noStroke();
        fill("#03756d")
        rect(0, 330, width, 320)
        pop();

        //house
        push();
        noStroke();
        fill("#760a0a")
        rect(width / 2 - 200, height / 2 - 220, 500, 400, 180, 180, 15, 15)
        fill("#bf715e")
        rect(width / 2 - 100, 10, 300, 200, 300, 300, 100, 100)
        pop();
        //door
        push();
        fill("black")
        rect(width / 2 - 50, height / 1.9, 100, 150, 50, 50, 10, 10)
        pop();
        drawPlayer()


    }

}

function drawStars() {
    randomSeed(6)

    for (let i = 0; i < 26; i++) {
        let x = random(0, width)
        let y = random(0, 300)
        noStroke()
        fill("white")
        rect(x, y, 10, 10)
        fill(255, 40)
        ellipse(x, y, 20)
    }

}

function drawPlayer() {
    push();
    fill(255)
    imageMode(CENTER);
    image(playerPic, player.x, player.y, playerPic.width * player.size, playerPic.height * player.size)
    pop();
}



function drawTelescopeScreen() {
    if (telescope) {
        drawBkgStarry()
        drawPlanet()
        drawTelescope()
    }
}



//draws the background
function drawBkgStarry() {
    push();
    image(starrySkyPic, 0, 0, width, height)
    pop();
}

//the planet hitbox so that when the player clicks on this invisible circle,
//it seems like if they clicked on the planet on the drawing I did
function drawPlanet() {
    push();
    fill(20, 100, 50, 40)
    ellipse(710, 565, 110)
    pop();
}


//draws the huge ellipse with a ridiculous amount of strokeWeight, to simulate a telescope
function drawTelescope() {
    push();
    strokeWeight(2200)
    stroke("black")
    fill(20, 20, 20, 0)
    ellipse(mouseX, mouseY, 3350)
    pop();
}

function mousePressed() {
    if (beginning) {
        telescope = true
        beginning = false
    }
}

