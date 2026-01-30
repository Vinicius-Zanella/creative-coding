
function windowResized() {
    resizeCanvas(windowWidth, windowHeight);
    background(0);
}


// --- Config ---
const ballCount = 21;
const maxSpeed = 21
const circleSize = 36;


// --- Global ---
let ballList = [];


// --- Init ---
function setup() {
  	var cnv = createCanvas(windowWidth, windowHeight);
    cnv.style('display', 'block');

	for (let c = 0; c < ballCount; c++) {
		ballList.push(new Mover(random(width), random(height)));
	}
	
	fill(222);
	ellipseMode(CENTER);
	frameRate(21);
}

// --- Loop ---
function draw() {
    background(10, 10, 20);

	for (let c of ballList) {
		c.move(mouseX, mouseY);
		c.bounceEdges();
		c.draw();
	}
}


// --- Ball Class ---
class Mover {
	constructor(x, y) {
		this.pos = createVector(x, y);
		this.vel = createVector(0, 0);
	}

	move(x, y) {
		let target = createVector(x, y);
		let dir = p5.Vector.sub(target, this.pos);

		dir.setMag(0.5);
		
		// change movement when pressing mouse

		this.vel.add(dir);
		this.vel.limit(maxSpeed);
		this.pos.add(this.vel);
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
		circle(this.pos.x, this.pos.y, circleSize);
	}
}
