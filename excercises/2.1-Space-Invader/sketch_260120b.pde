
int size = 7;
int sizeX;
int pixelSize;

void setup() {
  // Init
  size(400, 400);
  background(0);
  noStroke();
  frameRate(0.5);
  
  // Pre processing
  sizeX = size;
  if (sizeX%2 == 1) { sizeX++; }
  sizeX = int(sizeX/2);
  pixelSize = int(width/size);
}

void draw() {
  color[] colours = new color[6];
  colours[0] = color(random(0,255), random(0,255), random(0,255));
  colours[1] = color(random(0,255), random(0,255), random(0,255));
  colours[2] = color(random(0,255), random(0,255), random(0,255));
  
  for (int y = 0; y < size; y++) {
    for (int x = 0; x < sizeX; x++) {
      fill(colours[int(random(0, 6))]);
      square(x*pixelSize, y*pixelSize, pixelSize);
      square(width-(x+1)*pixelSize, y*pixelSize, pixelSize);
    }
  }
  
}

void mousePressed() { saveFrame("output-####.png"); }
