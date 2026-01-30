
function windowResized() {
    resizeCanvas(windowWidth, windowHeight);
    background(0);
}

function handleFile(file) {
	if (file.type === "image") {
		img = loadImage(file.data);
	}
}

// - Configurations -
let img;

// --- Init ---
function setup() {
    var cnv = createCanvas(windowWidth, windowHeight);
    cnv.style('display', 'block');

    background(10, 10, 20);

    createFileInput(handleFile);
}

// --- Loop ---
function draw() {
	if (img) {
    	image(img, 0, 0, width, height);
    }
}

