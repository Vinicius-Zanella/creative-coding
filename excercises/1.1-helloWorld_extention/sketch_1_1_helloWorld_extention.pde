
int center[];

// Init
void setup() {
  size(750, 750);    // Testing if the int array would break
  background(140, 120, 100);
  strokeWeight(4);
  frameRate(60);
  center = new int[] { width/2, height/2};
}

void draw() {
  float[] colors = { random(100, 150), random(150, 200), random(150, 250), random(200, 255) };
  fill(colors[0], colors[1], colors[2], colors[3]);
  stroke(colors[0]-25, colors[1]-25, colors[2]-25, colors[3]-10);
  
  colors = new float[] { random(10, width-10), random(10, height-10), 0 };
  float radius = sqrt(pow(colors[0]-center[0], 2) + pow(colors[1]-center[1], 2)) / 4;
  while(radius >= 20) {
    circle(colors[0], colors[1], radius);
    radius -= 20;
  }
}

void mousePressed() { saveFrame("output-####.png"); }


/*
Art idea: A shark that follows your mouse to bop it.
  The shark is a line of circles (Youtube) that moves sideways.
  There is a swarm of fishes on the screen that moves with a simple instruction set and goes out of the way for the shark
*/
