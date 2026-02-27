let playerName = '';

// Hide intro story and show name input
function startIntro() {
    document.getElementById('intro-story').style.display = 'none';
    document.getElementById('player-name').style.display = 'block';
}

// Start game and get player name
function startGame() {
    const input = document.getElementById('playerName');
    playerName = input.value.trim();
    if (playerName === '') {
        alert('Please enter your name.');
        return;
    }
    showScene();
}

// First scene of the game
function showScene() {
    document.getElementById('game-content').innerHTML = `
  <p>Welcome, <strong>${playerName}</strong>! <br>
  Dora reaches a crossroads when followed the butterfly. Help Dora to choose a path..</p>
  <img src="images/forest-path.jpg" alt="Forest Path"/>
  <button onclick="playClickSound(); choosePath('left')">Golden forest with whispering leaves</button>
    <button onclick="playClickSound(); choosePath('right')">Honey air and strange music</button>`;
}

// Options in the first scene of the game
function choosePath(direction) {
    if (direction === 'left') {
        showScene1();
    } else if (direction === 'right') {
        showScene2();
    }
}

function showScene1() {
    document.getElementById('game-content').innerHTML = `
    <p>Dora finds a river. There is a wobbly bridge and a small boat. Which one do you suggest her to choose?</p>
    <img src="images/bridge-boat.jpg" alt="Bridge Boat"/>
    <button onclick="playClickSound(); chooseRiverOption('bridge')">Cross the bridge</button>
      <button onclick="playClickSound(); chooseRiverOption('boat')">Take the boat</button>`;
}

function showScene2() {
    document.getElementById('game-content').innerHTML = `
    <p>Dora find a glowing cave with two tunnels. One is blue and one is red. Which one do you suggest her to enter?</p>
    <img src="images/tunnels.jpg" alt="Tunnels"/>
    <button onclick="playClickSound(); chooseTunnelOption('blue')">Blue tunnel</button>
    <button onclick="playClickSound(); chooseTunnelOption('red')">Red tunnel</button>
      `;
}

function chooseRiverOption(option) {
    if (option === 'bridge') {
        document.getElementById('game-content').innerHTML = `
      <p>The bridge looks weak. Can she go fast or slow?</p>
      <img src="images/bridge.jpg" alt="Bridge"/>
      <button onclick="playClickSound(); chooseOption('fast')">Fast</button>
          <button onclick="playClickSound(); chooseOption('slow')">Slow</button>`;
    } else if (option === 'boat') {
        document.getElementById('game-content').innerHTML = `
      <p>The boat is shaky. How does Dora steer?</p>
      <img src="images/boat.jpg" alt="Boat"/>
      <button onclick="playClickSound(); chooseOption('slowdown')">Slow down</button>
            <button onclick="playClickSound(); chooseOption('speedup')">Speed up</button>`;
    }
}

function chooseTunnelOption(color) {
    if (color === 'blue') {
        document.getElementById('game-content').innerHTML = `
      <p>A sparkly fairy appears and asks a simple riddle. What do you do?</p> 
      <img src="images/fairy.jpg" alt="Fairy"/>
      <button onclick="playClickSound(); chooseOption('answer')">Try to answer</button>
      <button onclick="playClickSound(); chooseOption('walkaway')">Walk away</button>
           `;
    } else if (color === 'red') {
        document.getElementById('game-content').innerHTML = `
      <p>A fire fox appears and wants to play a memory game. What do you say?</p>
      <img src="images/firefox.jpg" alt="Firefox"/> 
      <button onclick="playClickSound(); chooseOption('play')">Play the game</button>
      <button onclick="playClickSound(); chooseOption('noplay')">Say no</button>
          `;
    }
}

// 8 possible outcomes
function chooseOption(choice) {
    if (choice === 'fast') {
        showBadEnding('The bridge breaks! <br> Dora land in soft moss but can’t get out. She is stuck in the forest!');
    } else if (choice === 'slow') {
        showGoodEnding('Dora walks slowly and make it across safely. She finds a door out of the forest!');
    } else if (choice === 'slowdown') {
        showGoodEnding('It works! Dora crosses the river and finds the exit. Great job!');
    } else if (choice === 'speedup') {
        showBadEnding('Dora tries her best, but the boat flips. She lands on a tiny island.');
    } else if (choice === 'answer') {
        showGoodEnding('Dora answers correctly! The fairy claps and shows her the way out.');
    } else if (choice === 'walkaway') {
        showBadEnding('Dora gets lost in the cave and the tunnel closes behind her.');
    } else if (choice === 'play') {
        showBadEnding('Dora plays the game. The firefox feels happy and shows her the way out.');
    } else if (choice === 'noplay') {
        showBadEnding('The firefox gets upset and makes the path disappear. She is trapped!');
    } else {
        alert("Error!!");
    }
}

// You win the game, play again
function showGoodEnding(reason, image) {
    document.getElementById('game-content').innerHTML = `
    <p>Congratulations, <strong>${playerName}</strong>! <br><br>${reason}</p>
    <p>You’ve completed the adventure!</p>
    <button onclick="playClickSound(); restartGame()">Play Again</button>
        `;
}

// When you fail the game, play again
function showBadEnding(reason) {
    document.getElementById('game-content').innerHTML = `
    <p><strong>Game Over!!</strong> <br><br>${reason}</p>
    <p>Don't give up, <strong>${playerName}</strong>! Try again to find the exit!</p>
          <button onclick="playClickSound(); restartGame()">Try Again</button>`;
}

//To restart the game
function restartGame() {
    const gameContent = document.getElementById('game-content');
    gameContent.innerHTML = `
    <div id="intro-story">
      <p id="game-story">Once upon a time, there was a curious and brave girl named Dora. 
            <br><br>One misty morning, she followed a glowing butterfly into the woods near her village. The deeper she went, the more the forest changed. The trees whispered secrets, the wind shimmered with magic, and the path behind her slowly vanished into fog. <br><br>
            She realized she had entered the Enchanted Forest — a mysterious place that no one had ever returned from.
            To escape, she must answer the questions. 
            <br>Choose wisely at every turn, and earn the favor of magical beings. 
            <br>Every decision brings her closer to the exit… or traps her forever among the trees.
            <br><br>
          Can you help find her way out?</p>
      <button onclick="playClickSound(); startIntro()">Begin Your Journey</button>
    </div>
    <div id="player-name" style="display: none;">
          <label for="playerName">Enter your name:</label>
          <input type="text" id="playerName" />
          <button onclick="playClickSound(); startGame()">Start Adventure</button>
        </div>
          `;
}

// Toggle the background music
function toggleMusic() {
    const music = document.getElementById('background-music');
    if (music.paused) {
        music.play();
    } else {
        music.pause();
    }
  }

// To give click sound of button
function playClickSound() {
const clickSound = document.getElementById('click-sound');
clickSound.play();
}
