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
    background("black")
    await preload();


}


/**
 * OOPS I DIDN'T DESCRIBE WHAT MY DRAW DOES!
*/
async function draw() {

    drawBeginningScreen();
    drawTelescopeScreen();

}


function drawBeginningScreen() {
    if (beginning) {
        //ground
        push();
        noStroke();
        fill("#007971")
        rect(0, 330, width, 320)
        pop();

        //house
        push();
        noStroke();
        fill("#6f0505")
        rect(width / 2 - 200, height / 2 - 220, 500, 400, 180, 180, 15, 15)
        fill("#bf5e61")
        rect(width / 2 - 100, 10, 300, 200, 300, 300, 100, 100)
        pop();
        //door
        push();
        fill("black")
        rect(width / 2 - 50, height / 2, 100, 150, 50, 50, 10, 10)
        pop();
        drawPlayer()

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
        drawTelescope()
    }
}



//draws the background
function drawBkgStarry() {
    push();
    image(starrySkyPic, 0, 0, width, height)
    pop();
}

//draws the huge ellipse with a ridiculous amount of strokeWeight, to simulate a telescope
function drawTelescope() {
    push();
    strokeWeight(1200)
    fill(20, 20, 20, 0)
    ellipse(mouseX, mouseY, 1350)
    pop();
}

function mousePressed() {
    if (beginning) {
        telescope = true
        beginning = false
    }
}
