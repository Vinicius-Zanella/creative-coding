
function windowResized() {
    resizeCanvas(windowWidth, windowHeight);
    background(0);
}

let size;
let direction = [1, 2, 3];
let offsetX = [1, 2, 3];
let offsetY = [1, 2, 3];
let colours = [1, 2, 3];

const colums = 12;
const rows = 24;
const rotationFactor = 4;
const offsetFactor = 16;
const animationThrottle = 8;

// --- Init ---
function setup() {
    var cnv = createCanvas(windowWidth, windowHeight);
    cnv.style('display', 'block');

	fill(0, 0, 0, 0);
    angleMode(DEGREES);
    strokeWeight(4);
    noStroke();

    size = min(width / (colums+2), height / (rows+2));

	const max = colums * rows;
    for (let c = 0; c <= max; c++) {
    	direction[c] = random(-rotationFactor, rotationFactor);
    	offsetX[c] = random(-offsetFactor, offsetFactor);
    	offsetY[c] = random(-offsetFactor, offsetFactor);
    	colours[c] = color(random(0, 255), random(0, 255), random(0, 255), random(200, 255));
    }

    frameRate(16);
}

// --- Loop ---
function draw() {
	background(200);
	translate(size, size);
	for (let x = 0; x < colums; x++) {
		for (let y = 0; y < rows; y++) {
			let index = x + y * colums;
			push();
				translate(x*size + offsetX[index], y*size + offsetY[index]);
				rotate(2 * y * sin(millis()/animationThrottle) * direction[index]);
				fill(colours[index]);
				rect(-offsetX[index], -offsetY[index], size, size);
			pop();
		}
	}
}
