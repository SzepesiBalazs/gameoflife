import Cell from "../src/Cell.js";

describe("Cell", () => {
  let cell;

  beforeEach(() => {
    cell = new Cell(0, 0);
  });
  test("Cell should be alive by default", () => {
    expect(cell.isAlive).toBe(true);
  });
});
