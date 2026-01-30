
function windowResized() {
    resizeCanvas(windowWidth, windowHeight);
    background(0);
}

function setup() {
    var cnv = createCanvas(windowWidth, windowHeight);
    cnv.style('display', 'block');
    background(255);
    stroke(255);
    colorMode(HSB, 360, 100, 100);
    frameRate(5);
    //smooth(4);
    angleMode(DEGREES);
    ellipseMode(CORNER);


	let size = width / 36;
	const angles = [0, 90, 180, 270];
	
    for (let x = 0; x < width; x += size) {
    	for (let y = 0; y < height; y += size) {
    		fill(340, random(70, 80), random(35, 100));
    		//square(x, y, size);
    		let n = int(random(0, 5));
    		let xx = x;
    		let yy = y;
    		switch(n) {
    			case 0: xx = xx - size; yy = yy - size; break;
    			case 1: yy = yy - size; break;
    			case 3: xx = xx - size; break;
    		}
    		arc(xx, yy, 2*size, 2*size, angles[n], angles[n]+90);
    		//arc(x, y, size, size, 0, 360);
    	}
    }
