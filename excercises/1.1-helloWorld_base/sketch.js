function setup() {
    var cnv = createCanvas(windowWidth, windowHeight);
    cnv.style('display', 'block');
    noStroke();
    background(50, 150, 160);
    frameRate(10);
}

function windowResized() {
    resizeCanvas(windowWidth, windowHeight);
    background(0);
}

function draw() {
    fill(random(40, 60), random(125, 175), random(135, 185), random(75, 100));
    circle(random(10, width-10), random(10, height-10), random(5, 50));
}

function invader(width, height, pixelCount) {
    let r = () => random(50, 255);
    let c = () => color(r(), r(), r());
    let colors = [ color(0), color(0), color(0), c(), c(), c()];
    let scaleX = width / pixelCount;
    let scaleY = height / pixelCount;
    let symmetricColumnCount = floor(pixelCount / 2);
    for (let row = 0; row < pixelCount; row++) {
        let deltaY = row * scaleY;
        for (let column = 0; column < symmetricColumnCount; column++) {
            fill(random(colors));
            rect(column * scaleX, deltaY, scaleX, scaleY);
            rect((pixelCount - 1 - column) * scaleX, deltaY, scaleX, scaleY);
        }
        if(0 != pixelCount % 2) {
            fill(random(colors));
            rect(symmetricColumnCount * scaleX, deltaY, scaleX, scaleY);

        }
    }
}
