const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

const dino = {
    x: 50,
    y: 150,
    width: 40,
    height: 60,
    jumping: false,
    jumpHeight: 100,
    jumpCount: 0
};

const cactus = {
    x: canvas.width,
    y: 150,
    width: 30,
    height: 40,
    speed: 2
};
const rock = {
    x: canvas.width + 500, 
    y: cactus.y, // Ground level
    width: 50, // Rock width
    height: 20, // Rock height
    speed: 1 // Speed at which the rock moves
};
const bird = {
    x: canvas.width + 900,   // starts farther away
    y: 50,                  // higher than cactus/rock
    width: 40,
    height: 20,
    speed: 3                 // faster than both
};

let score = 0;
let gameLoop;
let isNight = false;
let gameStarted = false;

function drawDino() {
    ctx.fillStyle = 'green';
    ctx.fillRect(dino.x, dino.y - dino.height, dino.width, dino.height);
}

function drawCactus() {
    ctx.fillStyle = 'red';
    ctx.fillRect(cactus.x, cactus.y - cactus.height, cactus.width, cactus.height);
}
function drawRock() {
    ctx.fillStyle = 'brown'; 
    ctx.fillRect(rock.x, rock.y - rock.height, rock.width, rock.height);
}
function drawBird() {
    ctx.fillStyle = 'purple';
    ctx.fillRect(bird.x, bird.y - bird.height, bird.width, bird.height);
}

function drawScore() {
    ctx.fillStyle = 'black';
    ctx.font = '20px Arial';
    ctx.fillText(`Score: ${score}`, 10, 30);
}

function drawStartScreen() {
    ctx.fillStyle = 'black';
    ctx.font = '30px Arial';
    ctx.fillText('Press Space to Start', canvas.width / 2 - 120, canvas.height / 2);
}

function jump() {
    if (!dino.jumping) {
        dino.jumping = true;
        dino.jumpCount = 0;
    }
}

function update() {
    if (!gameStarted) return;
    let difficulty = 1 + score * 0.02; // Increase speed with score
    difficulty = Math.min(difficulty, 2);
    // Clear & fill background based on mode
    if (isNight) {
    ctx.fillStyle = 'black';     // night background
    } else {
    ctx.fillStyle = '#f7f7f7';   // daytime grey 
    }
    // Clear canvas
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Update dino position
    if (dino.jumping) {
        dino.jumpCount++;
        if (dino.jumpCount < 26) {
            dino.y -= 6;
        } else if (dino.jumpCount < 52) {
            dino.y += 6;
        } else {
            dino.jumping = false;
            dino.y = 150;
        }
    }

    // Update cactus position
    cactus.x -= cactus.speed * difficulty;
    if (cactus.x < -cactus.width) {
        cactus.x = canvas.width;
        score++;
    }
    // Update rock position
    rock.x -= rock.speed * difficulty;
    if (rock.x < -rock.width) {
        rock.x = canvas.width + 500; // Randomize next rock position
        score++;
    }
    // Update bird position
    bird.x -= bird.speed * difficulty;
    if (bird.x < -bird.width) {
        bird.x = canvas.width + 900; 
        score++;
    }
    // Toggle day/night every 10 points
    // Toggle night mode based on score
    if (score >= 10) {
    isNight = true;
    } else {
    isNight = false;
    }

    // Check collision
    const cactusHitHeight = cactus.height * 0.7; // 70% of full height
    if (
        dino.x < cactus.x + cactus.width &&
        dino.x + dino.width > cactus.x &&
        dino.y > cactus.y - cactusHitHeight
    ) {
        gameOver();
    }
    if (
        dino.x < rock.x + rock.width &&
        dino.x + dino.width > rock.x &&
        dino.y > rock.y - rock.height
    ) {
        gameOver();
    }
    if (
    dino.x < bird.x + bird.width &&
    dino.x + dino.width > bird.x &&
    dino.y - dino.height < bird.y + 20 && 
    dino.y > bird.y - bird.height + 10 // Adjusted hitbox for bird
    ) {     
        gameOver();
    }

    // Draw game objects
    drawDino();
    drawCactus();
    drawRock();
    drawBird();
    drawScore();
}

function gameOver() {
    cancelAnimationFrame(gameLoop);
    ctx.fillStyle = 'black';
    ctx.font = '30px Arial';
    ctx.fillText(`Game Over! Score: ${score}`, canvas.width / 2 - 100, canvas.height / 2);
    ctx.font = '20px Arial';
    ctx.fillText('Press Space to Restart', canvas.width / 2 - 80, canvas.height / 2 + 40);
    gameStarted = false;
}

function gameLoopFunction() {
    update();
    gameLoop = requestAnimationFrame(gameLoopFunction);
}

function startGame() {
    gameStarted = true;
    score = 0;
    // Reset positions
    cactus.x = canvas.width;
    rock.x = canvas.width + 500;
    bird.x = canvas.width + 900;
    dino.y = 150;
    dino.jumping = false;
    dino.jumpCount = 0;
    isNight = false;
    gameLoopFunction();
}

// Event listeners
document.addEventListener('keydown', (event) => {
    if (event.code === 'Space') {
        if (!gameStarted) {
            startGame();
        } else {
            jump();
        }
    }
});

// Initial draw of start screen
drawStartScreen();
