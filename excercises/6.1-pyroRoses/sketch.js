
function windowResized() {
    resizeCanvas(windowWidth, windowHeight);
    background(0);
}

// --- Globals ---
let battery = [];
let index = 0;
let fuse = 1;

// --- Init ---
function setup() {
    var cnv = createCanvas(windowWidth, windowHeight);
    cnv.style('display', 'block');

	background(10, 10, 20);
	//noStroke();

	//frameRate(12);

	battery[0] = new firework();
}

function draw() {
	background(10, 10, 20, 64);

	fuse--;
	
	if (fuse < 0) {
		battery[index] = new firework();
		index++;
		fuse = random(15, 50);
	}

	for(let c = index-1; c >= 0; c--) {
		battery[c].tick();
		if (battery[c].alpha < 0) {
			battery.splice(c, 1);
			index--;
		}
	}

	
}

class firework {
	constructor() {
		this.colour = color(random(100,200), random(100,200), random(100,200));
		this.boomColour = color(red(this.colour)*1.25, green(this.colour)*1.25, blue(this.colour)*1.25);
		this.flareSize = random(8, 12);
		this.particleSize = this.flareSize * 0.2;
		this.bombTime = random(3000, 9000);
		this.alpha = 255;
		this.fadeSpeed = random(0.004, 0.04);
		this.upSpeed = random(0.05, 0.1);
		this.downSpeed = random(0.001, 0.01);;
		this.posX = random(0, width);
		this.posY = height;
		this.n = int(random(1, 7));
		this.d = int(random(1, 7));
		// n != d
		this.boomSize = random (100, 200);
		this.rotation = random (TWO_PI);
		this.size = 0;

		// Flags
		this.lastTime = millis() / 4;
		this.exploded = false;
	} // Evdo was here :3

	tick() {
		let newTime = millis() / 4;
		let delta = newTime - this.lastTime;
		
		if (!this.exploded) {
			this.posY -= delta * this.upSpeed;
			this.bombTime -= delta;
			if (this.bombTime <= 0) this.exploded = true;

			strokeWeight(this.flareSize * 1.5);
			stroke(222);
			point(this.posX, this.posY);
			strokeWeight(this.flareSize);
			stroke(this.colour);
			point(this.posX, this.posY);
		} else {
			this.posY += delta * this.downSpeed;
			this.alpha -= delta * this.fadeSpeed;
			if(this.size < 1) this.size += 0.1;

			strokeWeight(this.particleSize);
			this.boomColour.setAlpha(this.alpha);
			stroke(this.boomColour);
			push();
			translate(this.posX, this.posY);
			rotate(this.rotation);
			rose(this.n, this.d, this.boomSize * this.size);
			pop();
		}
	}
}

function rose(n, p, a) {
	point(0, 0);
	//beginShape();
	for (let theta = 0; theta <= 8*TWO_PI; theta += 0.1) {
		let r = a * cos(n/p * theta);
		let x = r * cos(theta);
		let y = r * sin(theta);
		point(x, y);
	}
	//endShape();
}
