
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
	strokeWeight(2);

	background(10, 10, 20);
}

let theta = 0;

// --- Main ---
function draw() {
	translate(width / 14 + 10, height / 14 + 10);
	basic();

	translate(0, height / 7);
	spiral();

	translate(0, height / 7);
	fraction();

	theta += 0.01;
	if (theta >= 2*TWO_PI) {
		noLoop();
	}
}

function basic() {
	let a = width / 14;
	push();
	for (let c = 1; c < 7; c++) {
		let x = cos(theta);
		let y = sin(theta);
		point(a*x, a*y);

		let r = a * cos(c * theta);
	
		x *= r;
		y *= r;
		point(x, y);
		translate(width / 6, 0)
	}
	pop();
}

function spiral() {
	let a = width / 14;
	push();
	for (let c = 1; c < 7; c++) {
		let x = cos(theta);
		let y = sin(theta);
		point(a*x, a*y);

		let r = map(theta, 0, TWO_PI, 0, c*a);
		r = r % a;
	
		x *= r;
		y *= r;
		point(x, y);
		translate(width / 6, 0)
	}
	pop();
}

function fraction() {
	let a = width / 14;
	push();
	for (let c = 1; c < 7; c++) {
		let x = cos(theta);
		let y = sin(theta);
		point(a*x, a*y);

		let r = a * cos(c/(3) * theta);
	
		x *= r;
		y *= r;
		point(x, y);
		translate(width / 6, 0)
	}
	pop();
}
