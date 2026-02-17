# gameoflife

Grid has a 2D multidimensional array, 
Cell is either alive or dead, 
Game has the 4 main rules.

1. Creating the rules in the Game

execute underpopulation rule (less than 2 alive, dies) in the end is true or false (either dead or alive)
arguement: cell (isAlive, position (not x,y but number assigned by the coordinates))
getNeighbors in cell, calculate current cells neighbors. [array of positions]

example:

currentCells position is 0,0 which is 1, and also isAlive true.
neighbors are an array of positions in this case, 0,1/1,0/1,1
all three neighbors are dead, so currentcell will die and isalive is false.
getNeighbors needs the grid as an arguements, so it can get their positions.


this.board = new Grid()

in grid constructor, create()



fill grid in with either dead or live cells (we need a random dead or alive cell generator)
after the initialization get the rules
rule after rule