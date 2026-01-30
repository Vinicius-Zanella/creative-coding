
// Init
void setup() {
  size(500, 500);
  background(50, 150, 160);
  noStroke();
  frameRate(10);
}

void draw() {
  fill(random(40, 60), random(125, 175), random(135, 185), random(75, 100));
  circle(random(10, width-10), random(10, height-10), random(5, 50));
}



/*
Art idea: A shark that follows your mouse to bop it.
  The shark is a line of circles (Youtube) that moves sideways.
  There is a swarm of fishes on the screen that moves with a simple instruction set and goes out of the way for the shark
*/
