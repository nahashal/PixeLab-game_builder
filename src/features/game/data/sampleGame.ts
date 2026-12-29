// A small test game, stored as one HTML string (the AI will return this same format later)
export const sampleGame = `<!DOCTYPE html>
<html>
<head>
  <style>html, body { margin: 0; height: 100%; background: #0f172a; overflow: hidden; }</style>
  <script src="https://cdn.jsdelivr.net/npm/phaser@3.90.0/dist/phaser.min.js"></script>
</head>
<body>
<script>
  // Shared game state
  let player, rocks, scoreText, score = 0, over = false;

  // Runs once: creates the player, the rocks and the score
  function create() {
    score = 0;
    over = false;
    player = this.add.rectangle(400, 540, 50, 50, 0x38bdf8);
    this.physics.add.existing(player);
    rocks = this.physics.add.group();
    scoreText = this.add.text(20, 20, "Score: 0", { fontSize: "28px" });

    // Moves the player to the mouse or finger
    this.input.on("pointermove", (p) => { if (!over) player.x = p.x; });

    // Drops a new rock every 0.6 seconds
    this.time.addEvent({ delay: 600, loop: true, callback: () => dropRock(this) });

    // Ends the game when a rock hits the player
    this.physics.add.overlap(player, rocks, () => endGame(this));
  }

  // Adds one falling rock at a random position
  function dropRock(scene) {
    if (over) return;
    const rock = scene.add.circle(Phaser.Math.Between(30, 770), -20, 20, 0xf97316);
    rocks.add(rock);
    rock.body.setVelocityY(300);
  }

  // Runs every frame: removes passed rocks and adds a point for each
  function update() {
    rocks.getChildren().slice().forEach((rock) => {
      if (rock.y > 620) {
        rock.destroy();
        score += 1;
        scoreText.setText("Score: " + score);
      }
    });
  }

  // Stops the game and restarts it on the next click
  function endGame(scene) {
    if (over) return;
    over = true;
    scene.physics.pause();
    scene.add.text(400, 300, "Game over - click to restart", { fontSize: "32px" }).setOrigin(0.5);
    scene.input.once("pointerdown", () => scene.scene.restart());
  }

  // Starts Phaser and scales the game to fit the preview
  new Phaser.Game({
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: "#0f172a",
    physics: { default: "arcade" },
    scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH },
    scene: { create, update },
  });
</script>
</body>
</html>`;