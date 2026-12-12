/**
 * Head in the Stars
 * Justine Cormier
 * 
 * Second part/link of my game. 
 * Link to the beginning: https://justjust11-bit.github.io/cart253/topics/Head-In-The-Stars/gameStart/
 */

"use strict";

//all game states
let beginning = true
let telescope = false;
let travel = false

//images imported
let starrySkyPic = undefined
let playerPic = undefined

//position and size for the image
let player = {
    x: 50,
    y: 520,
    size: 0.5
}

//position and size of planet (ellipse over the planet i drew)
let planet = {
    x: 710,
    y: 565,
    size: 110
}

//YES button for player to click on, and travel to the (other link)
let button = {
    x: 500,
    y: 430,
    size: 100,
    fill: "#0f0f0f",
    stroke: 50
}



//preloads the photos
async function preload() {
    starrySkyPic = await loadImage("./assets/images/sky_planets.png")
    playerPic = await loadImage("./assets/images/player.png");
}


/**
 * creates the canvas and awaits preload
*/
async function setup() {
    createCanvas(1000, 610)
    await preload();
}


/**
 * draws the beginning screen, with the building, and the telecrope screen
*/
async function draw() {
    drawBeginningScreen();
    drawTelescopeScreen();
}

/**
 * draws the player, a red house. the ground is green
 */
function drawBeginningScreen() {
    if (beginning) {
        background("black")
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

/**
 * draws the stars that look like pixel art
 */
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

/**
 * draws the player on the screen
 */
function drawPlayer() {
    push();
    fill(255)
    imageMode(CENTER);
    image(playerPic, player.x, player.y, playerPic.width * player.size, playerPic.height * player.size)
    pop();
}

/**
 * move the player using WASD
 */
function keyPressed() {
    player.y = constrain(player.y, playerPic.height / 3, height - 20)
    player.x = constrain(player.x, 0 + playerPic.width / 3, width + player.size - 20)
    //move the player down S
    if (beginning && keyCode === 83) {
        player.y += 60
    }
    //move the player up W
    if (beginning && keyCode === 87) {
        player.y -= 60
    }
    //move the player to the right D
    if (beginning && keyCode === 68) {
        player.x += 60
    }
    //move the player to the left A
    if (beginning && keyCode === 65) {
        player.x -= 60
    }
}

/**
 * draws the whole telescope screen
 */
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
    ellipse(planet.x, planet.y, planet.size)
    pop();
}


//draws the huge ellipse with a ridiculous amount of strokeWeight, to simulate a telescope
function drawTelescope() {
    push();
    strokeWeight(2200)
    stroke("black")
    fill(20, 20, 20, 0)
    ellipse(mouseX, mouseY, 2350)
    pop();
}

/**
 * if youre in beginning and click, you go in telescope mode,
 * if you click on the planet, you get offered to travel,
 * and if you click yes, you get sent to the next link/prototype
 */
function mousePressed() {
    if (beginning) {
        telescope = true
        beginning = false
    } else if (telescope) {
        checkOverlapPlanet()
    } else if (travel) {
        //click on the yes button
        let d = dist(mouseX, mouseY, button.x, button.y)
        if (d < button.size / 2) {
            window.location.href =
                "https://justjust11-bit.github.io/cart253/topics/Head-In-The-Stars/whack-a-hole/";
        }
    }
}

/**
 * check if where the player clicks is overlapping with where the
 * planet is
 */
function checkOverlapPlanet() {
    //planet overlap
    let d = dist(mouseX, mouseY, planet.x, planet.y)
    if (d < planet.size / 2) {
        drawTravel()
        telescope = false
        travel = true
    }
}

/**
 * screen that freezes and offers player to travel to said found planet
 */
function drawTravel() {
    //ellipse in the back of text (red)
    push();
    fill(255, 0, 0, 50)
    ellipse(width / 2, height / 2, 500)
    pop();
    //text 
    push();
    textSize(50)
    fill("#fff9f9")
    text("TRAVEL TO THIS PLANET?", 200, height / 2)
    pop();

    push();
    strokeWeight(5)
    stroke(button.stroke)
    fill(button.fill)
    ellipse(button.x, button.y, button.size)
    pop();
    //yes button
    push();
    fill("#b4b4b4")
    textSize(30)
    text("YES", button.x - 30, button.y + 10)
    pop();

}
