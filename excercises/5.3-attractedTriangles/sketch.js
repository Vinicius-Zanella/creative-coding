
function windowResized() {
    resizeCanvas(windowWidth, windowHeight);
    background(0);
}


// --- Config ---
const hunterCount = 64;
const maxSpeed = 21;
const hunterSize = 12;


// --- Global ---
let hunterList = [];
let img;


// --- Init ---
function setup() {
  	var cnv = createCanvas(windowWidth, windowHeight);
    cnv.style('display', 'block');

	for (let c = 0; c < hunterCount; c++) {
		hunterList.push(new Hunter(random(width), random(height)));
	}
	
	fill(200);
	noStroke();
	frameRate(42);
	//angleMode(DEGREES);
	background(10, 10, 20);
}


// --- Loop ---
function draw() {
    background(10, 10, 20, 200);

	for (let c of hunterList) {
		c.move(mouseX, mouseY);
		c.bounceEdges();
		c.draw();
	}
}


// --- Ball Class ---
class Hunter {
	constructor(x, y) {
		this.pos = createVector(x, y);
		this.vel = createVector(0, 0);
		this.dir = createVector(0, 0);
	}

	move(x, y) {	
		let target = createVector(x, y);
		this.dir = p5.Vector.sub(target, this.pos);

		//this.dir.setMag(0.5);
		this.dir.normalize();
		this.dir.mult(0.5);
		
		// change movement when pressing mouse
		// this.acc = mousePressed ? this.dir.mult(-1) : this.dir;

		this.vel.add(this.dir);
		this.vel.limit(maxSpeed);
		this.pos.add(this.vel);

		this.angle = atan2(this.dir.y, this.dir.x);
	}

	// Chec kedges
	bounceEdges() {
		if ((this.pos.x < 0) || (this.pos.x > width)) {
			this.vel.x = -this.vel.x;
		}
		if ((this.pos.y < 0) || (this.pos.y > height)) {
			this.vel.y = -this.vel.y;
		}
	}

	draw() {
		push();
		translate(this.pos);
		rotate(this.angle);
		triangle(0, -hunterSize, 2*hunterSize, 0, 0, hunterSize);
		pop();
	}
}
