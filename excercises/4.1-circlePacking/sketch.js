
function windowResized() {
    resizeCanvas(windowWidth, windowHeight);
    background(0);
}

// - Configurations -
const distance = 5;

// --- Init ---
function setup() {
    var cnv = createCanvas(windowWidth, windowHeight);
    cnv.style('display', 'block');

	background(5, 5, 12);

	ellipseMode(CENTER);
	noStroke();
	fill(225);
	
}

let index = 0;
let pointsX = [0];
let pointsY = [0];
let sizes = [0.1];
let growthFlag = [1];

// --- Loop ---
function draw() {
	let x = random(0, width);
	let y = random(0, height);
	pointsX[index] = x;
	pointsY[index] = y;
	sizes[index] = 1;
	growthFlag[index] = 1;

	for (let c = 0; c <= index; c++) {
		if (growthFlag[c] == 0) continue;
			
		for(let i = 0; i <= index; i++) {
			if (i == c) continue;

			const touching = dist(pointsX[c], pointsY[c], pointsX[i], pointsY[i]) <= sizes[c]/2 + sizes[i]/2 + distance;
			if (touching) {
				growthFlag[c] = 0;
				break;
			}
		}

		sizes[c] += 0.5;
		circle(pointsX[c], pointsY[c], sizes[c])
		
	}

	/*
	for (let c = 0; c <= index; c++) {
		// if flag
		if (growthFlag[c] != 0) {
			for(let i = 0; i <= index; i++) {
				if (i != c) {
					if (dist(pointsX[c], pointsY[c], pointsX[i], pointsY[i]) <= sizes[c]/2 + sizes[i]/2 + distance) {
						growthFlag[c] = 0;
					}
				}
			}
			sizes[c] = sizes[c] + 0.5;
		}
		circle(pointsX[c], pointsY[c], sizes[c]);
	}
	*/

	index++;
}
