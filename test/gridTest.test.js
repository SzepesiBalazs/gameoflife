import Grid from "../src/Grid";

describe("Grid", () => {
  let grid;

  beforeEach(() => {
    grid = new Grid(10, 10);
    grid.generateBoard();
  });

  test("Board start empty", () => {
    const grid = new Grid();
    expect(grid.board).toHaveLength(0);
  });

  test("Generateboard fills the board with cells", () => {
    expect(grid.board).toHaveLength(10);
    expect(grid.board[0]).toHaveLength(10);
  });
});
