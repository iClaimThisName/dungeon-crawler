const player = "P";
const wallTile = "[X]";
const startTile = "S";
const exitTile = "E";
const pathTile = ".";
const chestTile = "c";
const monsterTile = "m";
const emptyTile = "-";

let mapArray = [];
let startCoords = {};
let exitCoords = {};

const createMapArray = (height, width) => {
    for (let y = 0; y < height; y++) {
        mapArray[y] = [];

        for (let x = 0; x < width; x++) {
            mapArray[y].push(emptyTile);
        }
    }
};

const createOuterWalls = () => {
    for (let y = 0; y < mapArray.length; y++) {
        mapArray[y][0] = wallTile;
        mapArray[y][mapArray[0].length - 1] = wallTile;
    }

    for (let x = 0; x < mapArray[0].length; x++) {
        mapArray[0][x] = wallTile;
        mapArray[mapArray.length - 1][x] = wallTile;
    }
};

const createExit = () => {
    let min = 1;
    let maxY = mapArray.length - 2;
    let maxX = mapArray[0].length - 2;

    switch (Math.floor(Math.random() * 4)) {
        case 0:
            exitCoords.y = 0;
            exitCoords.x = Math.floor(Math.random() * (maxX - min + 1)) + min;
            break;

        case 1:
            exitCoords.y = mapArray.length - 1;
            exitCoords.x = Math.floor(Math.random() * (maxX - min + 1)) + min;
            break;

        case 2:
            exitCoords.y = Math.floor(Math.random() * (maxY - min + 1)) + min;
            exitCoords.x = 0;
            break;

        case 3:
            exitCoords.y = Math.floor(Math.random() * (maxY - min + 1)) + min;
            exitCoords.x = mapArray[0].length - 1;
            break;
    }

    console.log(`exit placed at y: ${exitCoords.y} and x: ${exitCoords.x}`);

    mapArray[exitCoords.y][exitCoords.x] = exitTile;
};

/* const isWall = (direction, y, x) => {
    switch (direction) {
        case "left":
            return mapArray[y][x - 1] === wallTile ? true : false;
        case "right":
            return mapArray[y][x + 1] === wallTile ? true : false;
        case "up":
            return mapArray[y - 1][x] === wallTile ? true : false;
        case "down":
            return mapArray[y + 1][x] === wallTile ? true : false;
    }
}; */

const adjacentTile = (direction, tile) => {
    switch (direction) {
        case "left":
            return mapArray[tile.y][tile.x - 1];
        case "right":
            return mapArray[tile.y][tile.x + 1];
        case "up":
            return mapArray[tile.y - 1][tile.x];
        case "down":
            return mapArray[tile.y + 1][tile.x];
    }
};

/* const isExit = (direction, y, x) => {
    switch (direction) {
        case "left":
            if (mapArray[y][x - 1] === exitTile) {
                return true;
            } else {
                return false;
            }
        case "right":
            if (mapArray[y][x + 1] === exitTile) {
                return true;
            } else {
                return false;
            }
        case "up":
            if (mapArray[y - 1][x] === exitTile) {
                return true;
            } else {
                return false;
            }
        case "down":
            if (mapArray[y + 1][x] === exitTile) {
                return true;
            } else {
                return false;
            }
    }
}; */

const createPath = () => {
    let isFirstMove = true;
    let dir;
    let lastSpot;
    let currentTile = {
        y: exitCoords.y,
        x: exitCoords.x,
    };
    let furthest = {};
    let diffScore;
    let tileAmount = Math.floor(
        0.8 * ((mapArray.length - 2) * (mapArray[0].length - 2)),
    );
    console.log("required path tiles: " + tileAmount);

    const setLastSpot = () => {
        if (dir === "left") {
            return "right";
        }
        if (dir === "right") {
            return "left";
        }
        if (dir === "up") {
            return "down";
        }
        if (dir === "down") {
            return "up";
        }
    };

    const setDir = () => {
        if (!isFirstMove) {
            do {
                switch (Math.floor(Math.random() * 6)) {
                    case 0:
                        dir = "left";
                        break;
                    case 1:
                        dir = "right";
                        break;
                    case 2:
                        dir = "up";
                        break;
                    case 3:
                        dir = "down";
                        break;
                    //make it more likely to move straight
                    case 4:
                    case 5:
                        break;
                }
            } while (
                dir === lastSpot ||
                adjacentTile(dir, currentTile) === wallTile ||
                adjacentTile(dir, currentTile) === exitTile ||
                adjacentTile(dir, currentTile) === undefined
            );
        } else {
            exitCoords.y === 0 ? (dir = "down") : "";
            exitCoords.y === mapArray.length - 1 ? (dir = "up") : "";
            exitCoords.x === 0 ? (dir = "right") : "";
            exitCoords.x === mapArray[0].length - 1 ? (dir = "left") : "";

            isFirstMove = false;
        }
    };

    const checkFurthestFromExit = () => {
        let yDiff;
        let xDiff;

        if (currentTile.y > exitCoords.y) {
            yDiff = currentTile.y - exitCoords.y;
        } else if (currentTile.y < exitCoords.y) {
            yDiff = exitCoords.y - currentTile.y;
        } else {
            yDiff = 0;
        }

        if (currentTile.x > exitCoords.x) {
            xDiff = currentTile.x - exitCoords.x;
        } else if (currentTile.y < exitCoords.x) {
            xDiff = exitCoords.x - currentTile.x;
        } else {
            xDiff = 0;
        }

        if (!diffScore || xDiff + yDiff > diffScore) {
            furthest.y = currentTile.y;
            furthest.x = currentTile.x;
            diffScore = xDiff + yDiff;
        }
    };

    const placeTiles = () => {
        for (i = 0; i <= tileAmount; i++) {
            setDir();
            lastSpot = setLastSpot();

            switch (dir) {
                case "left":
                    currentTile.x--;
                    break;
                case "right":
                    currentTile.x++;
                    break;
                case "up":
                    currentTile.y--;
                    break;
                case "down":
                    currentTile.y++;
                    break;
            }

            checkFurthestFromExit();
            mapArray[currentTile.y][currentTile.x] = pathTile;
        }
    };

    const placeStart = () => {
        Object.assign(startCoords, furthest);
        mapArray[startCoords.y][startCoords.x] = startTile;
    };

    const fillWalls = () => {
        for (element in mapArray) {
            let currentRow = element;

            for (element in mapArray[currentRow]) {
                if (mapArray[currentRow][element] === emptyTile) {
                    mapArray[currentRow][element] = wallTile;
                }
            }
        }
    };

    placeTiles();
    placeStart();
    fillWalls();
};

const printMap = () => {
    const cols = mapArray.length;
    const rows = mapArray[0].length;
    const grid = document.querySelector(".map");
    let i = 0;

    while (grid.lastChild) {
        grid.removeChild(grid.lastChild);
    }

    grid.style.setProperty("--map-col", cols);
    grid.style.setProperty("--map-row", rows);

    for (element in mapArray) {
        let currentRow = element;

        for (element in mapArray[currentRow]) {
            newDiv = document.createElement("div");
            newDiv.textContent = mapArray[currentRow][element];
            newDiv.style.color = "black";
            grid.appendChild(newDiv);
        }
    }
};

const createMap = (height = 5, width = 5) => {
    mapArray = [];
    createMapArray(height, width);
    createOuterWalls();
    createExit();
    createPath();
    console.log(mapArray);
    printMap();
};

createMap(15, 15);
