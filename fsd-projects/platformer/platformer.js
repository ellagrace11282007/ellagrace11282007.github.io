$(function () {
  // initialize canvas and context when able to
  canvas = document.getElementById("canvas");
  ctx = canvas.getContext("2d");
  window.addEventListener("load", loadJson);

  function setup() {
    if (firstTimeSetup) {
      halleImage = document.getElementById("player");
      projectileImage = document.getElementById("projectile");
      cannonImage = document.getElementById("cannon");
      $(document).on("keydown", handleKeyDown);
      $(document).on("keyup", handleKeyUp);
      firstTimeSetup = false;
      //start game
      setInterval(main, 1000 / frameRate);
    }

    // Create walls - do not delete or modify this code
    createPlatform(-50, -50, canvas.width + 100, 50); // top wall
    createPlatform(-50, canvas.height - 10, canvas.width + 100, 200, "navy"); // bottom wall
    createPlatform(-50, -50, 50, canvas.height + 500); // left wall
    createPlatform(canvas.width, -50, 50, canvas.height + 100); // right wall

    //////////////////////////////////
    // ONLY CHANGE BELOW THIS POINT //
    //////////////////////////////////

    // TODO 1 - Enable the Grid
    // toggleGrid();

    // TODO 2 - Create Platforms
    createPlatform(1000, 650, 75, 40);
    createPlatform(1200, 435, 50, 60);
    createPlatform(200, 100, 100, 10);
    createPlatform(800, 515, 100, 10);
    createPlatform(370, 360, 140, 5);
    createPlatform(300, 500, 40, 20);
    createPlatform(570, 500, 50, 15);
    createPlatform(380, 245, 28, 20);
    createPlatform(500, 120, 500, 4);

    // TODO 3 - Create Collectables
    createCollectable("steve", 500, 450);
    createCollectable("grace", 1200, 200);
    createCollectable("max", 375, 100);

    // TODO 4 - Create Cannons
    createCannon("top", 200, 1000);
    createCannon("right", 300, 1000);
    createCannon("left", 500, 1000);

    //////////////////////////////////
    // ONLY CHANGE ABOVE THIS POINT //
    //////////////////////////////////
  }

  registerSetup(setup);
});
