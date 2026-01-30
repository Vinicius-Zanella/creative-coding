
function windowResized() {
    resizeCanvas(windowWidth, windowHeight);
    background(0);
}

const timeStep = 100;
const timeThrottle = 100;

// --- Init ---
function setup() {
    var cnv = createCanvas(windowWidth, windowHeight);
    cnv.style('display', 'block');

    angleMode(DEGREES);
    rectMode(CENTER);
    frameRate(16);

	strokeWeight(2);
	noFill();
}

let time = 0;

// --- Loop ---
function draw() {
	background(200);
	
	translate(width/2, height/2);

	let maxCount = 200;
	let count = int(map(mouseX, 0, width, 3, maxCount));
	
	for (let c = 0; c <= count; c++) {
		rotate(map(count, 3, maxCount, 5, 10 * mouseY / height));
		scale(map(mouseX, 0, width, 0.8, 0.97));
		rect(0, 0, width, height);
	}
}
