
function windowResized() {
    resizeCanvas(windowWidth, windowHeight);
    background(0);
}

// - Configurations -
let size;
let factor = 0.5;
let depth = 2;


// --- Init ---
function setup() {
    var cnv = createCanvas(windowWidth, windowHeight);
    cnv.style('display', 'block');

	rectMode(CENTER);
	noStroke();
	fill(10, 10, 40);
	frameRate(10);

	size = min(width, height) -25;
}

// --- Loop ---
function draw() {
	depth = int(map(mouseX, 0, width, 0, 7));
	
	background(220);
	translate(width/2, height/2);

	drawFractal(depth);
}

// --- Loop ---
function drawFractal(depth) {
	scale(1/3);
	if (depth == 0) {
		rect(0, 0, size, size);
	} else {
		depth--;
		for(let x = -1; x < 2; x++) { for(let y = -1; y < 2; y++) {
			if(x == 0 && y == 0) {
				rect(0, 0, size, size);
				continue;
			}
			push();	
			translate(width * x, width * y);
			drawFractal(depth);
			pop();
		}}
	}
}

