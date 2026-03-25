// <-- Prep -->
// Polar Bear
var polarBear = createSprite(400, 300);
polarBear.setAnimation("polarBear");
polarBear.scale = "0.35";
// Carp
var carp = createSprite(100, 200);
carp.setAnimation("carp");
carp.scale = "0.10";
// Penguin
var penguin = createSprite(100, 300);
penguin.setAnimation("penguin");
penguin.scale = 0.15;

// Velocities
carp.velocityX = -2;
polarBear.velocityX = -2;

//create the variables
var score = 0;
var health = 100;

function draw() {
  // Background
  background("aqua");
  fill("blue");
  rect(0, 300, 400, 100);


  // <-- Sprite Interactions -->
  if (penguin.isTouching(polarBear)) {
    polarBear.rotation = 30;
    carp.x = 0;
    health = health - 1;
  } else {
    polarBear.rotation = 0;
  }
  // Point added  
  if (penguin.isTouching(carp)) {
    carp.x = randomNumber(420, 480);
    carp.y = randomNumber(100, 250);
    score = score + 1;
  }

  // <-- Jumping -->
  // If the player reaches the ground, stop moving down.
  if (penguin.y > 330) {
    penguin.velocityX = 0;
    penguin.velocityY = 0;
  }
  // Jump feature with space
  if (penguin.y > 0) {
    if (keyDown("space")) {
      penguin.velocityY = -5;
    } else if ((keyDown("space"))) {
      penguin.velocityY = -10;
    }
  }
  
  // Penguin send back down
  if (penguin.y < 100) {
    penguin.velocityY = 5;
  }
  // Carp Reset
  if (carp.x < -30) {
    carp.x = randomNumber(420, 480);
    carp.x = 430;
  }
  // Polar bear reset
  if (polarBear.x < -30) {
    polarBear.x = randomNumber(450, 480);
    polarBear.y = randomNumber(250, 350);
  }

  // Draw sprites
  drawSprites();
  
  // <-- Scoreboard -->
  // Scoreboard code
  fill("white");
  textSize(20);
  text("Score:", 30, 30);
  text(score, 100, 30);
  text("Health:", 30, 60);
  text (health, 100, 60);
  textSize(50);
  text("CARPIO", 175,50);
  // Game over
  if (health < 0) {
    background("black");
    fill("blue");
    textSize(30);
    text("Game Over. Try again!" , 50, 200);
  }
}
drawSprites();
