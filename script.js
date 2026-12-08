//your JS code here. If required.
const setupScreen = document.getElementById('setup-screen');
    const gameScreen = document.getElementById('game-screen');
    const player1Input = document.getElementById('player-1');
    const player2Input = document.getElementById('player-2');
    const submitBtn = document.getElementById('submit');
    const messageEl = document.querySelector('.message');
    const cells = document.querySelectorAll('.cell');

    const winPatterns = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6]
    ];

    let player1 = '';
    let player2 = '';
    let currentPlayer = 1;
    let boardState = Array(9).fill('');
    let gameActive = false;

    submitBtn.addEventListener('click', () => {
      const p1 = player1Input.value.trim();
      const p2 = player2Input.value.trim();

      if (!p1 || !p2) {
        return;
      }

      player1 = p1;
      player2 = p2;
      currentPlayer = 1;
      boardState = Array(9).fill('');
      gameActive = true;

      cells.forEach((cell) => {
        cell.textContent = '';
        cell.classList.remove('winner');
      });

      setupScreen.classList.add('hidden');
      gameScreen.classList.remove('hidden');
      messageEl.textContent = `${player1}, you're up`;
    });

    function checkWin(symbol) {
      for (const pattern of winPatterns) {
        if (pattern.every((index) => boardState[index] === symbol)) {
          pattern.forEach((index) => cells[index].classList.add('winner'));
          return true;
        }
      }
      return false;
    }

    cells.forEach((cell, index) => {
      cell.addEventListener('click', () => {
        if (!gameActive || boardState[index] !== '') {
          return;
        }

        const symbol = currentPlayer === 1 ? 'x' : 'o';
        const activeName = currentPlayer === 1 ? player1 : player2;

        boardState[index] = symbol;
        cell.textContent = symbol;

        if (checkWin(symbol)) {
          messageEl.textContent = `${activeName} congratulations you won!`;
          gameActive = false;
          return;
        }

        if (boardState.every((val) => val !== '')) {
          messageEl.textContent = "It's a draw!";
          gameActive = false;
          return;
        }

        currentPlayer = currentPlayer === 1 ? 2 : 1;
        const nextName = currentPlayer === 1 ? player1 : player2;
        messageEl.textContent = `${nextName}, you're up`;
      });
    });