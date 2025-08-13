const canvas = document.getElementById('mazeCanvas');
const ctx = canvas.getContext('2d');
let rows, cols, cellSize;
let maze = [];
let player, end;

function startGame() {
  const size = parseInt(document.getElementById('difficulty').value);
  rows = cols = size;
  cellSize = canvas.width / cols;
  maze = [];
  player = { x: 0, y: 0 };
  end = { x: cols - 1, y: rows - 1 };

  createMaze();
  draw();
}

function createMaze() {
  // initialize grid
  for (let y = 0; y < rows; y++) {
    maze[y] = [];
    for (let x = 0; x < cols; x++) {
      maze[y][x] = { top: true, right: true, bottom: true, left: true, visited: false };
    }
  }
  generateMaze(0, 0);
}

function generateMaze(cx, cy) {
  maze[cy][cx].visited = true;
  const dirs = ['top','right','bottom','left'].sort(() => Math.random() - 0.5);
  dirs.forEach(dir => {
    let nx = cx, ny = cy;
    if (dir === 'top') ny--;
    else if (dir === 'right') nx++;
    else if (dir === 'bottom') ny++;
    else if (dir === 'left') nx--;
    if (nx >= 0 && nx < cols && ny >= 0 && ny < rows && !maze[ny][nx].visited) {
      maze[cy][cx][dir] = false;
      maze[ny][nx][{top:'bottom', right:'left', bottom:'top', left:'right'}[dir]] = false;
      generateMaze(nx, ny);
    }
  });
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.strokeStyle = '#000';
  ctx.lineWidth = 2;

  maze.forEach((row, y) => {
    row.forEach((cell, x) => {
      const px = x * cellSize, py = y * cellSize;
      if (cell.top) ctx.strokeRect(px, py, cellSize, 0);
      if (cell.right) ctx.strokeRect(px + cellSize, py, 0, cellSize);
      if (cell.bottom) ctx.strokeRect(px, py + cellSize, cellSize, 0);
      if (cell.left) ctx.strokeRect(px, py, 0, cellSize);
    });
  });

  // player
  ctx.fillStyle = 'blue';
  ctx.fillRect(player.x * cellSize + 4, player.y * cellSize + 4, cellSize - 8, cellSize - 8);

  // end point
  ctx.fillStyle = 'red';
  ctx.fillRect(end.x * cellSize + 4, end.y * cellSize + 4, cellSize - 8, cellSize - 8);
}

function movePlayer(dx, dy) {
  const cell = maze[player.y][player.x];
  if (dx === -1 && !cell.left) player.x--;
  else if (dx === 1 && !cell.right) player.x++;
  else if (dy === -1 && !cell.top) player.y--;
  else if (dy === 1 && !cell.bottom) player.y++;
  draw();
  if (player.x === end.x && player.y === end.y) {
    document.getElementById('message').textContent = '🎉 You Win!';
  }
}

window.addEventListener('keydown', e => {
  switch(e.key) {
    case 'ArrowUp': movePlayer(0, -1); break;
    case 'ArrowDown': movePlayer(0, 1); break;
    case 'ArrowLeft': movePlayer(-1, 0); break;
    case 'ArrowRight': movePlayer(1, 0); break;
  }
});