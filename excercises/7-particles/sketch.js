
function windowResized() {
    resizeCanvas(windowWidth, windowHeight);
    background(0);
}

function handleFile(file) {
	if (file.type === "image") {
		img = loadImage(file.data);
	}
}

// - Globals-
let img;
let cloud = [];

// --- Init ---
function setup() {
    var cnv = createCanvas(windowWidth, windowHeight);
    cnv.style('display', 'block');

    createFileInput(handleFile);

	noStroke();
	fill(200, 200, 200, 100);
	ellipseMode(CENTER);
	//imageMode(CENTER);

    background(10, 10, 20);
}

// --- Loop ---
function draw() {
	background(10, 10, 20);

	cloud.push(new smoke());

	for (let c = cloud.length-1; c >= 0; c--) {
		cloud[c].update();
		cloud[c].show();
		if (cloud[c].alpha < 0) cloud.splice(c, 1);
	}
}

// -- Particle --
class smoke {
	constructor() {
		this.posX = width/2;
		this.posY = height-25;
		this.velX = random(-0.5, 0.5);
		this.velY = random(1, 2);

		this.alpha = 200;
		this.lastTime = millis() / 1000;
	}

	update() {
		let newTime = millis() / 1000;
		let delta = newTime - this.lastTime;

		this.posX += this.velX * delta;
		this.posY -= this.velY * delta;
		this.alpha -= 1;
	}

	show() {
		if (img) {
			tint(255, 0, 0);
	  		image(img, this.posX-10, this.posY-10, this.posX+10, this.posY+10);
		} else {
			fill(222, 222, 222, this.alpha);
			circle(this.posX, this.posY, 20);
		}
	}
}
