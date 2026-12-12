// Conway's Game of Life on a canvas. No libraries.
(function () {
  var canvas = document.getElementById("life");
  var ctx = canvas.getContext("2d");
  var size = 8;
  var cols = Math.floor(canvas.width / size);
  var rows = Math.floor(canvas.height / size);
  var grid = new Uint8Array(cols * rows);
  var timer = null;

  function idx(x, y) {
    return ((y + rows) % rows) * cols + ((x + cols) % cols);
  }

  function draw() {
    ctx.fillStyle = "#111";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#7fdc7f";
    for (var y = 0; y < rows; y++)
      for (var x = 0; x < cols; x++)
        if (grid[idx(x, y)]) ctx.fillRect(x * size, y * size, size - 1, size - 1);
  }

  function step() {
    var next = new Uint8Array(cols * rows);
    for (var y = 0; y < rows; y++) {
      for (var x = 0; x < cols; x++) {
        var n = 0;
        for (var dy = -1; dy <= 1; dy++)
          for (var dx = -1; dx <= 1; dx++)
            if (dx || dy) n += grid[idx(x + dx, y + dy)];
        var alive = grid[idx(x, y)];
        next[idx(x, y)] = (n === 3 || (alive && n === 2)) ? 1 : 0;
      }
    }
    grid = next;
    draw();
  }

  function randomize() {
    for (var i = 0; i < grid.length; i++) grid[i] = Math.random() < 0.25 ? 1 : 0;
    draw();
  }

  canvas.addEventListener("click", function (e) {
    var r = canvas.getBoundingClientRect();
    var x = Math.floor((e.clientX - r.left) * (canvas.width / r.width) / size);
    var y = Math.floor((e.clientY - r.top) * (canvas.height / r.height) / size);
    grid[idx(x, y)] ^= 1;
    draw();
  });

  var toggle = document.getElementById("life-toggle");
  toggle.addEventListener("click", function () {
    if (timer) { clearInterval(timer); timer = null; toggle.textContent = "start"; }
    else { timer = setInterval(step, 80); toggle.textContent = "stop"; }
  });
  document.getElementById("life-random").addEventListener("click", randomize);
  document.getElementById("life-clear").addEventListener("click", function () {
    grid.fill(0);
    draw();
  });

  randomize();
})();
