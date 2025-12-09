document.addEventListener("DOMContentLoaded", () => {
  const canvas = document.getElementById("gameCanvas");
  const ctx = canvas.getContext("2d");
  const startButton = document.getElementById("startButton");
  const resetButton = document.getElementById("resetButton");

  const img1 = new Image();
  img1.src =
    "C:\\Users\\Vladimir Torres\\Documents\\pagina_web\\actividad6\\1.png";

  const img2 = new Image();
  img2.src =
    "C:\\Users\\Vladimir Torres\\Documents\\pagina_web\\actividad6\\2.1.png";

  const img3 = new Image();
  img3.src =
    "C:\\Users\\Vladimir Torres\\Documents\\pagina_web\\actividad6\\3.png";

  const img4 = new Image();
  img4.src =
    "C:\\Users\\Vladimir Torres\\Documents\\pagina_web\\actividad6\\4.png";

  const img5 = new Image();
  img5.src =
    "C:\\Users\\Vladimir Torres\\Documents\\pagina_web\\actividad6\\5.png";

  const blockImages = [img3, img4, img5];

  let gameRunning = false;
  let gameOver = false;
  let animationFrameId;

  let score = 0;

  const numCarriles = 4;
  const carrilWidth = canvas.width / numCarriles;
  const carriles = [];
  for (let i = 0; i < numCarriles; i++) {
    carriles.push(i * carrilWidth);
  }

  const player = {
    x: carriles[1] + carrilWidth / 2,
    y: canvas.height - 20,
    radius: 10,
    color: "#007bff",
    speed: 35,
    currentLane: 1,
  };

  const player2 = {
    x: carriles[2] + carrilWidth / 2,
    y: canvas.height - 50,
    radius: 10,
    color: "#ff7bff",
    speed: 35,
    currentLane: 2,
  };

  function drawRoad() {
    ctx.fillStyle = "#666";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#333";
    ctx.fillRect(0, 0, 20, canvas.height);
    ctx.fillRect(canvas.width - 20, 0, 20, canvas.height);

    ctx.strokeStyle = "#fff";
    ctx.lineWidth = 2;
    for (let i = 1; i < numCarriles; i++) {
      ctx.beginPath();
      ctx.moveTo(i * carrilWidth, 0);
      ctx.lineTo(i * carrilWidth, canvas.height);
      ctx.stroke();
    }
  }

  function drawPlayer() {
    if (img1.complete) {
      ctx.drawImage(
        img1,
        player.x - player.radius,
        player.y - player.radius,
        player.radius * 2,
        player.radius * 2
      );
    } else {
      ctx.beginPath();
      ctx.arc(player.x, player.y, player.radius, 0, Math.PI * 2);
      ctx.fillStyle = player.color;
      ctx.fill();
      ctx.closePath();
    }
  }

  function drawPlayer2() {
    if (img2.complete) {
      ctx.drawImage(
        img2,
        player2.x - player2.radius,
        player2.y - player2.radius,
        player2.radius * 2,
        player2.radius * 2
      );
    } else {
      ctx.beginPath();
      ctx.arc(player2.x, player2.y, player2.radius, 0, Math.PI * 2);
      ctx.fillStyle = player2.color;
      ctx.fill();
      ctx.closePath();
    }
  }

  function moveToLane(playerObj, laneIndex) {
    if (laneIndex >= 0 && laneIndex < numCarriles) {
      playerObj.currentLane = laneIndex;
      playerObj.x = carriles[laneIndex] + carrilWidth / 2;
    }
  }

  class Block {
    constructor(x, y, width, height, dy, image) {
      this.x = x;
      this.y = y;
      this.width = width;
      this.height = height;
      this.dy = dy;
      this.image = image;
    }

    draw() {
      if (this.image.complete) {
        ctx.drawImage(this.image, this.x, this.y, this.width, this.height);
      } else {
        ctx.fillStyle = "#ff0000";
        ctx.fillRect(this.x, this.y, this.width, this.height);
      }
    }

    update() {
      this.y += this.dy;

      if (this.y > canvas.height) {
        this.y = -this.height;

        const randomLane = Math.floor(Math.random() * numCarriles);
        this.x = carriles[randomLane] + (carrilWidth - this.width) / 2;
        this.dy = 1.5 + Math.random() * 2;

        score += 1;
      }
    }

    collides(player) {
      const collisionX =
        player.x + player.radius > this.x &&
        player.x - player.radius < this.x + this.width;
      const collisionY =
        player.y + player.radius > this.y &&
        player.y - player.radius < this.y + this.height;

      return collisionX && collisionY;
    }
  }

  const blocks = [];
  const blockCount = 10;

  function initializeBlocks() {
    blocks.length = 0;
    for (let i = 0; i < blockCount; i++) {
      const width = Math.min(carrilWidth * 0.8, Math.random() * 75 + 25);
      const height = 40;

      const randomLane = Math.floor(Math.random() * numCarriles);
      const x = carriles[randomLane] + (carrilWidth - width) / 2;

      const y = -height - i * 80;
      const dy = 1.5 + Math.random() * 2;
      const randomImage = blockImages[Math.floor(Math.random() * blockImages.length)];

      blocks.push(new Block(x, y, width, height, dy, randomImage));
    }
  }

  function gameLoop() {
    if (!gameRunning) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawRoad();

    for (const block of blocks) {
      block.update();
      block.draw();

      if (block.collides(player)) {
        gameOver = true;
        gameRunning = false;
        cancelAnimationFrame(animationFrameId);
        startButton.disabled = true;
        alert("Ya vete del ciber, obtuviste: " + score + " puntos");
        return;
      }

      if (block.collides(player2)) {
        gameOver = true;
        gameRunning = false;
        cancelAnimationFrame(animationFrameId);
        startButton.disabled = true;
        alert("Ya vete del ciber, obtuviste: " + score + " puntos");
        return;
      }
    }

    drawPlayer();
    drawPlayer2();

    animationFrameId = requestAnimationFrame(gameLoop);
  }

  document.addEventListener("keydown", (e) => {
    if (!gameRunning || gameOver) return;

    if (e.key === "ArrowLeft") {
      moveToLane(player, Math.max(0, player.currentLane - 1));
    } else if (e.key === "ArrowRight") {
      moveToLane(player, Math.min(numCarriles - 1, player.currentLane + 1));
    }
  });

  document.addEventListener("keydown", (e) => {
    if (!gameRunning || gameOver) return;

    if (e.key === "a") {
      moveToLane(player2, Math.max(0, player2.currentLane - 1));
    } else if (e.key === "d") {
      moveToLane(player2, Math.min(numCarriles - 1, player2.currentLane + 1));
    }
  });

  startButton.addEventListener("click", () => {
    if (!gameRunning && !gameOver) {
      gameRunning = true;
      startButton.disabled = true;
      gameLoop();

      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  });

  resetButton.addEventListener("click", () => {
    location.reload();
    score = 0;
  });

  function drawInitialScreen() {
    initializeBlocks();
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawRoad();
    drawPlayer();

    ctx.fillStyle = "#333";
    ctx.font = "24px Arial";
    ctx.textAlign = "center";
    ctx.fillText(
      'Pulsa "Iniciar Juego" para empezar',
      canvas.width / 2,
      canvas.height / 2
    );
  }

  drawInitialScreen();
});