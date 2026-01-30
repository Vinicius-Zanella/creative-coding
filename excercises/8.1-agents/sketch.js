
function windowResized() {
    resizeCanvas(windowWidth, windowHeight);
    background(0);
}

// - Globals-
let img;
let flock = [];
let forcefield = [];


// --- Init ---
function setup() {
    var cnv = createCanvas(windowWidth, windowHeight);
    cnv.style('display', 'block');

	strokeWeight(2);
	stroke(255);
	fill(200, 200, 200);
	ellipseMode(CENTER);

	for (let c = 0; c < 42; c++) {
		//flock.push(new Creature(random(width), random(height)));
	}

	initForces();
}

function mouseClicked() {
	flock.push(new Creature(mouseX, mouseY));
}


// --- Loop ---
function draw() {
	background(10, 10, 20);

	for (let c = 0; c < forcefield.length; c++) {
		forcefield[c].show();
	}

	for (let c = flock.length-1; c >= 0; c--) {
		flock[c].update();
		flock[c].show();
	}
}


// -- Particle --
class Creature {
	constructor(x, y) {
		this.size = 3;
		this.position = createVector(x, y);
		this.velocity = createVector(random(-1, 1), random(-1, 1));
		this.perception = 75;
		this.speed = 150;
		this.near = [];
		this.nearForce = [];

		this.lastTime = millis() / 1000;
	}

	update() {
		let newTime = millis() / 1000;
		let delta = newTime - this.lastTime;

		// iterate through all boids to get all close ones
		this.near = [];
		for (let c = 0; c < flock.length; c++) {
			if (flock[c] == this) {
				continue;
			}
			let distance = this.position.dist(flock[c].position);
			if (distance < this.perception) {
				this.near.push(flock[c]);
			}
		}

		// iterate through all forces to get local influence
		this.nearForce = [];
		for (let c = 0; c < Force.length; c++) {
			let distance = this.position.dist(forcefield[c].position);
			if (distance < this.perception) {
				this.nearForce.push(Force[c]);
			}
		}

		let acceleration = createVector(0, 0);
		acceleration.add(this.separate().mult(2));
		acceleration.add(this.align());
		acceleration.add(this.coherate());
		acceleration.add(this.forced());
		
		this.velocity.add(p5.Vector.mult(acceleration, delta));
		this.velocity.setMag(this.speed);
		this.position.add(p5.Vector.mult(this.velocity, delta));

		// "closed space"
		if (this.position.x < 0) this.position.x = width;
		if (this.position.x > width) this.position.x = 0;
		if (this.position.y < 0) this.position.y = height;
		if (this.position.y > height) this.position.y = 0;

		this.lastTime = newTime;
	}

	// -- Separation --
	separate() {
		let direction = createVector(0,0);
		if (this.near.length == 0) return direction;
		
		for (let c = 0; c < this.near.length; c++) {
			let distance = this.position.dist(this.near[c].position);
			let diff = p5.Vector.sub(this.position, this.near[c].position).normalize();
			diff.mult(this.perception-distance);
			direction.add(diff);
		}
		return direction.sub(this.velocity); // Steering
	}

	// -- Alignment --
	align() {
		let direction = createVector(0, 0);
		if (this.near.length == 0) return direction;
		
		for (let c = 0; c < this.near.length; c++) {
			direction.add(this.near[c].velocity);
		}
		direction = direction.div(this.near.length);
		
		return direction.sub(this.velocity);	// Steering
	}

	// -- Cohesion --
	coherate() {
		let direction = createVector(0, 0);
		if (this.near.length == 0) return direction;
		
		for (let c = 0; c < this.near.length; c++) {
			direction.add(this.near[c].position);
		}
		direction = direction.div(this.near.length);
		direction.sub(this.position);
		direction.setMag(this.speed);
		direction.sub(this.velocity);
		
		return direction;
	}

	// -- Forces --
	forced() {
		let direction = createVector(0, 0);
		if (this.nearForce.length == 0) return direction;
		
		for (let c = 0; c < this.nearForce.length; c++) {
			direction.add(this.nearForce[c].direction);
		}
		direction = direction.div(this.nearForce.length);
		
		return direction.sub(this.velocity);	// Steering
	}
	

	show() {
		push();
		translate(this.position);
		let angle = atan2(this.velocity.y, this.velocity.x);

		/*
		for (let c = 0; c < this.near.length; c++) {
			push();
			strokeWeight(1);
			stroke(200, 0, 0, 200);
			let temp = createVector(this.near[c].position.x, this.near[c].position.y);
			let v = p5.Vector.sub(temp, this.position);
			line(0, 0, v.x, v.y);
			pop();
		}
		*/
		
				
		rotate(angle);
		triangle(-this.size, -this.size, -this.size, this.size, 2*this.size, 0);
		stroke(200, 50, 50);
		strokeWeight(1);
		fill(200, 50, 50, 30);
		//circle(0, 0, this.perception);
		pop();
	}
}


// -- field config --
const resolution = 21;

// --- Force field ---
function initForces() {
	for (let x = 0; x < resolution; x++) {
		for (let y = 0; y < resolution; y++) {
			forcefield.push(new Force(x, y));
		}
	}
}

// --- Force ---
class Force {
	constructor(x, y) {
		let px = map(x, 0, resolution, 30, width);
		let py = map(y, 0, resolution, 30, height);
		this.position = createVector(px, py);
		this.direction = createVector(random(-1, 1), random(-1, 1));
		this.size = 3;

		if (x == 0) this.direction = 			createVector( 1, 0);
		if (x == resolution-1) this.direction = 	createVector(-1, 0);
		if (y == 0) this.direction = 			createVector( 0, 1);
		if (y == resolution-1) this.direction = 	createVector( 0, -1);
	}

	show() {
		//point(forcefield[c].position.x, forcefield[c].position.y);
		push();
		noStroke();
		fill(50, 50, 200, 200);
		translate(this.position);
		let angle = atan2(this.direction.y, this.direction.x);				
		rotate(angle);
		triangle(-this.size, -this.size, -this.size, this.size, 2*this.size, 0);
		pop();
	}
}

/*
Optimizations:
	- Grid. Check the current and surrounding grid, thats it.
	But how do you store the boids in the cells?

	- Tree structure
	You go through everything to create the tree and then just update it.
	You ask the closest of last frame if their closest are closer to you this frame than they where.
	(min is .5 and max is 1, so nothing should move faster than .5 per iteration)

	- Separate render- and update rate
	Alternatively update half the boids in one frame, the other half in the next

	- 
	
*/
