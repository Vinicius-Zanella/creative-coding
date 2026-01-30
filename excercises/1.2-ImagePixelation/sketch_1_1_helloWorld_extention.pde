
// Init
void setup() {
  size(960, 540);    // Testing if the int array would break
  PImage img = loadImage("XP.jpg");
  img.resize(width, height);
  
  background(0);
  //ellipseMode(CORNER);
  noStroke();
  
  //loadPixels();
  
  int gridDensity = 12;
  for (int x = 0; x < width; x += gridDensity) {
    for (int y = 0; y < height; y += gridDensity) {
      fill(img.get(x, max(y, 0)), 100);
      circle(x, y, random(20, 80));
    }
  }
  saveFrame("img-04.png");  // Manually increment this because saveFrame() was never intended for static use
}
