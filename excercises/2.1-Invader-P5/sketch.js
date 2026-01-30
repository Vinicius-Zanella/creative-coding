function setup() {
  var cnv = createCanvas(windowWidth, windowHeight);
  cnv.style('display', 'block');
  noStroke();
  background(0);
  frameRate(1);
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  background(0);
}

function draw() {
  let size = 50;
  for (let row = 0; row < floor(windowHeight / size); row++) {
    let y = row * (size + 10);
    for (let column = 0; column < floor(windowWidth / size); column++) {
      let x = column * (size + 10);
      push();
      translate(x, y),
      invader(size, size, 7);
      pop();
    }
  }
}

function invader(width, height, pixelCount) {
  let r = () => random(50, 255);
  let c = () => color(r(), r(), r());
  let colors = [ color(0), color(0), color(0), c(), c(), c()];
  let scaleX = width / pixelCount;
  let scaleY = height / pixelCount;
  let symmetricColumnCount = floor(pixelCount / 2);
  for (let row = 0; row < pixelCount; row++) {
    let deltaY = row * scaleY;
    for (let column = 0; column < symmetricColumnCount; column++) {
      fill(random(colors));
      rect(column * scaleX, deltaY, scaleX, scaleY);
      rect((pixelCount - 1 - column) * scaleX, deltaY, scaleX, scaleY);
    }
    if(0 != pixelCount % 2) {
      fill(random(colors));
      rect(symmetricColumnCount * scaleX, deltaY, scaleX, scaleY);

    }
  }
}