
function windowResized() {
    resizeCanvas(windowWidth, windowHeight);
    background(0);
}


// --- Config ---
const ballCount = 512;
const maxSpeed = 21;
const circleSize = 21;


// --- Global ---
let ballList = [];
let img;


// --- Init ---
function setup() {
  	var cnv = createCanvas(windowWidth, windowHeight);
    cnv.style('display', 'block');

	for (let c = 0; c < ballCount; c++) {
		ballList.push(new Mover(random(width), random(height)));
	}
	
	fill(200);
	strokeWeight(circleSize);
	noStroke();
	ellipseMode(CENTER);
	frameRate(42);
	background(10, 10, 20);

	createFileInput(handleFile);
}

// --- Loop ---
function draw() {
    background(10, 10, 20, 10);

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
		this.lastPos = createVector(this.pos);
		this.vel = createVector(0, 0);
	}

	move(x, y) {
		this.lastPos = this.pos;
	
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
		if (img) {
			fill(img.get(this.pos.x, this.pos.y));
		}
		circle(this.pos.x, this.pos.y, circleSize);
		line(this.lastPos.x, this.lastPos.y, this.pos.x, this.pos.y);
	}
}

// --- Image ---
function handleFile(file) {
	if (file.type === "image") {
		img = loadImage(file.data);
	}
}
