
function windowResized() {
    resizeCanvas(windowWidth, windowHeight);
    background(0);
}

// - Configurations -
const copies = 6;

// --- Init ---
function setup() {
    var cnv = createCanvas(windowWidth, windowHeight);
    cnv.style('display', 'block');

    angleMode(DEGREES);
   	stroke(200, 200, 200, 200);
	strokeWeight(21);

	background(5, 5, 12);
	translate(width/2, height/2);
	for (let c = 0; c < 6; c++) {
		push();
		stroke(250, 0, 0, 100);
		strokeWeight(1);
		rotate(angle * c);
		line(0, 0, 0, height);
		pop();
	}
}

// - Global Variables -
let pos = [0, 0, 0, 0];
let index = 2;
let flag = 0;
let angle = 360 / copies;

// --- Loop ---
function draw() {
	translate(width/2, height/2);
	
	if (flag == 1) {
		for (let c = 0; c < copies; c++) {
			push();
			rotate(angle * c);
			line(pos[0], pos[1], pos[2], pos[3]);
			scale(-1, 1);
			line(pos[0], pos[1], pos[2], pos[3]);
			pop();
		}

		flag = 0;
	}
}

// --- Button Callback ---
function mousePressed() {
	pos[index] = mouseX - width/2;
	pos[index+1] = mouseY - height/2;
	index = (index == 2) ? 0 : 2;
	flag = 1;
}
