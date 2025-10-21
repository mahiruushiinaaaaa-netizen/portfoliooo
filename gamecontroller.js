
let activeGame = null; // Track current iframe and container

function loadGame(container) {
  if (container.dataset.loaded) return;

  const iframe = document.createElement("iframe");
  iframe.src = "here/index.html";
  iframe.width = "300";
  iframe.height = "300";
  iframe.style.border = "none";
  iframe.allowFullscreen = true; 
  iframe.loading = "lazy";

  // Fullscreen & exit button container
  const controls = document.createElement("div");
  controls.className = "game-controls";
  controls.innerHTML = `
    <button class="fullscreen-btn" onclick="toggleFullscreen(this)">⛶ Fullscreen</button>
    <button class="exit-btn" onclick="stopGame()">✖ Exit</button>
  `;

  container.innerHTML = "";
  container.appendChild(controls);
  container.appendChild(iframe);

  container.dataset.loaded = "true";
  activeGame = { iframe, container };
}

function toggleFullscreen(button) {
  if (!activeGame) return;

  const iframe = activeGame.iframe;

  if (!document.fullscreenElement) {
    iframe.requestFullscreen().catch(err => {
      alert(`Error attempting fullscreen: ${err.message}`);
    });
    button.textContent = "⛶ Exit Fullscreen";
  } else {
    document.exitFullscreen();
    button.textContent = "⛶ Fullscreen";
  }
}

// Stop game and return placeholder
function stopGame() {
  if (!activeGame) return;

  // Exit fullscreen if active
  if (document.fullscreenElement) {
    document.exitFullscreen();
  }

  const { iframe, container } = activeGame;

  iframe.remove();

  container.innerHTML = `
    <p>▶ Click to load game</p>
    <div class="iframe-thumbnail">
      <img src="game-thumbnail.jpg" alt="Click to load game" width="300" height="300">
    </div>
  `;
  container.dataset.loaded = "";
  activeGame = null;
}

// Detect ESC key — exits fullscreen and stops the game
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    if (document.fullscreenElement) {
      document.exitFullscreen();
    } else if (activeGame) {
      stopGame();
    }
  }
});

