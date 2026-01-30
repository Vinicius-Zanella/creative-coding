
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

	ellipseMode(CENTER);
	noStroke();
	fill(200);

	size = min(width, height) -50;
}

// --- Loop ---
function draw() {
	depth = int(map(mouseX, 0, width, 1, 7));
	//factor = map(mouseY, 0, height, 0, 1);

	background(5, 5, 12);
	
	translate(width/2, height/2);

	drawFractal(depth);
}

function drawFractal(depth) {
	if (depth == 0) {
		circle(0, 0, size);
	} else {
		depth--;
		rotate(millis()/1000);
		scale(0.4);
		for(let x = -1; x < 2; x += 2) { for(let y = -1; y < 2; y += 2) {
			push();	
			scale(x, y);
			translate(width/2, height/2);
			drawFractal(depth);
			pop();
		}}
	}
}

function loopFour(x, y, depth) {
	
}
