
function windowResized() {
    resizeCanvas(windowWidth, windowHeight);
    background(0);
}

// --- Init ---
function setup() {
    var cnv = createCanvas(windowWidth, windowHeight);
    cnv.style('display', 'block');

	fill(182, 42, 64);
	stroke(164, 36, 42);
	strokeWeight(5);

	background(10, 10, 20);

	translate(width/4, height/4);
}

function gear(r1, r2, n, l) {
	n = TWO_PI / n;
	beginShape();
	for (let theta = 0; theta <= TWO_PI; theta += 0.01) {
		let size = r2 - (theta%n < n/2 ? 0 : l);
		let x = size * cos(theta);
		let y = size * sin(theta);
		vertex(x, y);
	}
	beginContour();
	for (let theta = TWO_PI; theta >= 0; theta -= 0.01) {
		x = r1 * cos(theta);
		y = r1 * sin(theta);
		vertex(x, y);
	}
	endContour();
	endShape(CLOSE);
}

function addGear(size, ) {
	
}

function draw() {
	translate(width/2, height/2);
	gear(64, 128, 12, 21);
}
