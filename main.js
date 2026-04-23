let gameStarted = false;

function startGame() {
  document.getElementById("startScreen").style.display = "none";
  document.getElementById("gameScreen").style.display = "block";

  gameStarted = true;
  initGame();
}

function initGame() {
  const canvas = document.getElementById("game");
  const ctx = canvas.getContext("2d");

  let score = 0;
  let gameOver = false;

  document.getElementById("score").innerText = score;

  // BALL
  let ball = {
    x: 200,
    y: 250,
    dx: 3,
    dy: -3,
    r: 10
  };

  // PADDLE
  let paddle = {
    x: 150,
    w: 100,
    h: 10
  };

  // BRICKS 🧱
  let bricks = [];
  let rows = 4;
  let cols = 6;
  let brickW = 60;
  let brickH = 20;
  let padding = 10;
  let offsetTop = 40;
  let offsetLeft = 20;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      bricks.push({
        x: c * (brickW + padding) + offsetLeft,
        y: r * (brickH + padding) + offsetTop,
        active: true
      });
    }
  }

  function draw() {
    if (!gameStarted) return;

    // BLACK BACKGROUND
    ctx.fillStyle = "black";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // BALL
    ctx.fillStyle = "yellow";
    ctx.beginPath();
    ctx.arc(ball.x, ball.y, ball.r, 0, Math.PI * 2);
    ctx.fill();

    // PADDLE
    ctx.fillStyle = "white";
    ctx.fillRect(paddle.x, 480, paddle.w, paddle.h);

    // BRICKS
    for (let i = 0; i < bricks.length; i++) {
      let b = bricks[i];
      if (b.active) {
        ctx.fillStyle = "cyan";
        ctx.fillRect(b.x, b.y, brickW, brickH);
      }
    }

    // MOVE BALL
    ball.x += ball.dx;
    ball.y += ball.dy;

    // WALLS
    if (ball.x <= 0 || ball.x >= canvas.width) ball.dx *= -1;
    if (ball.y <= 0) ball.dy *= -1;

    // PADDLE COLLISION
    if (
      ball.y + ball.r >= 480 &&
      ball.x > paddle.x &&
      ball.x < paddle.x + paddle.w
    ) {
      ball.dy *= -1;
      score++;
      document.getElementById("score").innerText = score;
    }

    // BRICK COLLISION
    for (let i = 0; i < bricks.length; i++) {
      let b = bricks[i];
      if (b.active) {
        if (
          ball.x > b.x &&
          ball.x < b.x + brickW &&
          ball.y > b.y &&
          ball.y < b.y + brickH
        ) {
          ball.dy *= -1;
          b.active = false;
          score += 5;
          document.getElementById("score").innerText = score;
        }
      }
    }

    // GAME OVER
    if (ball.y > canvas.height) {
      if (!gameOver) {
        gameOver = true;
        gameStarted = false;

        setTimeout(() => {
          alert("Game Over! Score: " + score);
          location.reload();
        }, 100);

        return;
      }
    }

    requestAnimationFrame(draw);
  }

  draw();

  // CONTROLS
  document.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") paddle.x -= 25;
    if (e.key === "ArrowRight") paddle.x += 25;

    if (paddle.x < 0) paddle.x = 0;
    if (paddle.x + paddle.w > canvas.width)
      paddle.x = canvas.width - paddle.w;
  });
}