import Cell from "./Cell.js";

export default class Grid {
  constructor(xCordinate = 10, yCordinate = 10) {
    this.xCordinate = xCordinate;
    this.yCordinate = yCordinate;
    this.board = [];
  }

  generateBoard() {
    for (let x = 0; x < this.xCordinate; x++) {
      const row = [];
      for (let y = 0; y < this.yCordinate; y++) {
        const isAlive = Math.random() >= 0.5;
        row.push(new Cell(x, y, isAlive));
      }
      this.board.push(row);
    }
    return this.board;
  }
}

//console.log(new Grid().generateBoard());

