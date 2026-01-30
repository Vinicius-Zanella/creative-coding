
function windowResized() {
    resizeCanvas(windowWidth, windowHeight);
    background(0);
}

let time = 0;

// --- Init ---
function setup() {
    var cnv = createCanvas(windowWidth, windowHeight);
    cnv.style('display', 'block');

	ellipseMode(CENTER);
	noStroke();
    angleMode(DEGREES);
}

// --- Loop ---
function draw() {
	background(10, 10, 20);

	// Sun
	// big yellow (center)
	translate(width/2, height/2);
	fill(200, 175, 25);
	circle(0, 0, 125);
	
	// Mercury
	// 1 grey
	push();
		noFill();
		stroke(222, 222, 222, 50);
		circle(0, 0, 200);
	pop();
	push();
	rotate(time);
	fill(150, 150, 150);
	circle(100, 0, 25);
	pop();

	// Venus
	// 5 orange
	push();
		noFill();
		stroke(222, 222, 222, 50);
		circle(0, 0, 300);
	pop();
	push();
	rotate(time / 2);
	fill(200, 150, 10);
	circle(150, 0, 40);
	pop();

	// Earth
	// 3 blue
	push();
		noFill();
		stroke(222, 222, 222, 50);
		circle(0, 0, 400);
	pop();
	push();
	rotate(time / 3);
	fill(10, 10, 200);
	circle(200, 0, 30);

		// Moon
	fill(200, 200, 200);
	translate(200, 0);
	rotate(time*2);
	circle(25, 0, 5);
	pop();

	// Mars
	// 2 red
	push();
		noFill();
		stroke(222, 222, 222, 50);
		circle(0, 0, 500);
	pop();
	push();
	rotate(time / 4);
	fill(222, 100, 10);
	circle(250, 0, 25);
	pop();

	// Jupiter
	// 10 beige strips
	push();
		noFill();
		stroke(222, 222, 222, 50);
		circle(0, 0, 600);
	pop();
	push();
	rotate(time / 5);
	fill(200, 200, 100);
	circle(300, 0, 50);
	pop();

	// Saturn
	// 6 yellow ting
	push();
		noFill();
		stroke(222, 222, 222, 50);
		circle(0, 0, 710);
	pop();
	push();
	rotate(time / 6);
	fill(175, 175, 25);
	circle(355, 0, 40);
	pop();

	// uranus
	// 5 light blue
	push();
		noFill();
		stroke(222, 222, 222, 50);
		circle(0, 0, 800);
	pop();
	push();
	rotate(time / 7);
	fill(100, 100, 200);
	circle(400, 0, 30);
	pop();

	// Neptune
	// 4 blue
	push();
		noFill();
		stroke(222, 222, 222, 50);
		circle(0, 0, 880);
	pop();
	push();
	rotate(time / 8);
	fill(100, 100, 222);
	circle(440, 0, 28);
	pop();

	// pluto
	// 0 grey optional
	push();
	rotate(time / 9);
	fill(100, 100, 100);
	circle(470, 0, 10);
	pop();


	time += 2;
}
