
PImage img;
int maxCount= 42;
int counter = maxCount;
int circleSize = 175;

// Init
void setup() {
  size(960, 540);    // Testing if the int array would break
  img = loadImage("Ursprungsbild.jpg");
  img.resize(width, height);
  
  background(0);
  noStroke();
  frameRate(60);
}

void draw() {
  if(circleSize < 1) { return; }
  
  int x = (int)random(0, width);
  int y = (int)random(0, height);
  
  if (counter > 0) {
    counter--;
  } else {
    counter = maxCount;
    circleSize = (int)(circleSize * 0.9);
  }
  
  fill(img.get(x, y), 150);
  circle(x, y, circleSize);
}

void mousePressed() { saveFrame("output-####.png"); }
