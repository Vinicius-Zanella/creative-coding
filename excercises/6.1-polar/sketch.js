
function windowResized() {
    resizeCanvas(windowWidth, windowHeight);
    background(0);
}

// --- Init ---
function setup() {
    var cnv = createCanvas(windowWidth, windowHeight);
    cnv.style('display', 'block');

	noFill();
	stroke(200, 50, 80);
	strokeWeight(1);

	background(10, 10, 20);

	let radius = width / 16;
	for(let y = 1; y < 7; y++) {
		translate(0, height / 7);
		push();
		for(let x = 1; x < 7; x++) {
			translate(width / 7, 0);
			rose(x, y, radius);
		}
		pop();
	}
}

function rose(n, p, a) {
	beginShape();
	for (let theta = 0; theta <= 8*TWO_PI; theta += 0.01) {
		let r = a * cos(n/p * theta);
		let x = r * cos(theta);
		let y = r * sin(theta);
		vertex(x, y);
	}
	endShape();
}
