
function windowResized() {
    resizeCanvas(windowWidth, windowHeight);
    background(0);
}

// --- Global declaration ---
let size = 36;
let smol = size / 2;
let smoler = size / 4;
let direction = [];

// --- Init ---
function setup() {
    var cnv = createCanvas(windowWidth, windowHeight);
    cnv.style('display', 'block');
    ellipseMode(CORNER);
    noStroke();
    angleMode(DEGREES);

	let i = 0;
	for (let x = -size; x < width+size; x += size) {
    	for (let y = -size; y < height+size; y += size) {
    		let index = x + y * width;
    		direction[i] = int(random(0, 2));
   		   	if (direction[i] == 0) {
   		   		direction[i]--;
   		    }
   		    direction[i] *= 32;
   		    i++;
    	}
    }
}

// --- Loop ---
function draw() {
	let i = 0;
	background(222);
    for (let x = -size; x < width+size; x += size) {
    	for (let y = -size; y < height+size; y += size) {
    		let xx = x + mouseX / direction[i];
    		let yy = y + mouseY / direction[i];
    		fill(10);
    		circle(xx, yy, size);
    		i++;
    	}
    }
	for (let x = -size; x < width+size; x += size) {
    	for (let y = -size; y < height+size; y += size) {   		
	   		fill(222);
   			circle(x+smoler, y+smoler, smol);
    	}
    }
}
