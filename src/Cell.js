export default class Cell {
  constructor(x, y, isAlive = true) {
    this.x = x;
    this.y = y;
    this.isAlive = isAlive;
  }
}
