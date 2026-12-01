let pos = startCoords;
let gameWon = false;
let steps = 0;
let visibleTiles = [];

let lastKey;
let keyDown;

const map = document.querySelector(".map");
const textLog = document.querySelector(".log-text-container");
const stepCounter = document.querySelector(".log-steps");
const buttonLeft = document.querySelector(".controls-item.left");
const buttonRight = document.querySelector(".controls-item.right");
const buttonUp = document.querySelector(".controls-item.up");
const buttonDown = document.querySelector(".controls-item.down");

const colorMain = "#8afc73";
const colorSecondary = "#52b23f";
const colorTertiary = "#206811";

const setWin = () => {
    printMap();
    setVisibleTiles();
    logAction("win");
    gameWon = true;
};

const getChildNum = (row, item) => {
    const childNum = Number(mapArray[0].length) * Number(row) + Number(item);
    return childNum;
};

const setVisibleTiles = (radius = 2) => {
    let range;

    visibleTiles.forEach((tile) => {
        let child = map.children[getChildNum(tile.y, tile.x)];
        child.style.color = "black";
        child.style.zIndex = 0;
    });

    visibleTiles = [];

    for (let row = 0; row <= radius * 2; row++) {
        let y = pos.y - radius + row;
        range = row <= radius ? (range = row) : (range += -1);

        for (let column = 0; column <= range; column++) {
            let x_left = pos.x - range + column;
            let x_right = pos.x + range - column;

            if (y < 0 || y > mapArray.length - 1) continue;

            if (!(x_left < 0) && !(x_left > mapArray[0].length - 1))
                visibleTiles.push({ y: y, x: x_left });

            if (!(x_right < 0) && !(x_right > mapArray[0].length - 1))
                visibleTiles.push({ y: y, x: x_right });
        }
    }

    visibleTiles.forEach((tile) => {
        let child = map.children[getChildNum(tile.y, tile.x)];
        let distance = Math.abs(tile.y - pos.y) + Math.abs(tile.x - pos.x);

        child.style.color = colorMain;
        child.style.zIndex = 2;
        child.style.opacity = 1 - distance * (1 / (radius + 1));
    });
};

//possibly refactor so it can queue up multiple messages easily
const logAction = (action) => {
    let newText = document.createElement("div");
    newText.classList.add("log-text");

    switch (action) {
        case "start":
            newText.textContent =
                "You wake up in a dark place surrounded by stone walls.";

            let newText2 = document.createElement("div");
            newText2.classList.add("log-text");
            newText2.textContent =
                "You don't know where you are but one thing is for certain: you need to get out ASAP";

            setTimeout(() => {
                textLog.insertBefore(newText2, textLog.firstChild);
            }, 2000);

            break;
        case "object":
            newText.textContent =
                "You can't move there, something is in the way";
            break;
        case "left":
            newText.textContent = "You move left";
            break;
        case "right":
            newText.textContent = "You move right";
            break;
        case "up":
            newText.textContent = "You move up";
            break;
        case "down":
            newText.textContent = "You move down";
            break;
        case "win":
            newText.textContent = "Congrats, you found the exit! You win!";
            break;
    }

    textLog.insertBefore(newText, textLog.firstChild);
};

const updateSteps = () => {
    stepCounter.textContent = "steps taken: " + steps;
};

//This needs a huge refactor
const movePlayer = (dir) => {
    const oldPos = { y: pos.y, x: pos.x };

    if (!gameWon) {
        switch (dir) {
            case "start":
                mapArray[pos.y][pos.x] = player;
                logAction("start");
                break;

            case "left":
                if (adjacentTile(dir, pos) == wallTile) {
                    logAction("object");
                    break;
                }

                if (adjacentTile(dir, pos) == exitTile) {
                    mapArray[pos.y][pos.x] = pathTile;
                    pos.x = pos.x - 1;
                    steps++;
                    logAction(dir);
                    setWin();
                    break;
                }

                mapArray[pos.y][pos.x] = pathTile;
                pos.x = pos.x - 1;
                steps++;
                logAction(dir);
                break;

            case "right":
                if (adjacentTile(dir, pos) == wallTile) {
                    logAction("object");
                    break;
                }

                if (adjacentTile(dir, pos) == exitTile) {
                    mapArray[pos.y][pos.x] = pathTile;
                    pos.x = pos.x + 1;
                    steps++;
                    logAction(dir);
                    setWin();
                    break;
                }

                mapArray[pos.y][pos.x] = pathTile;
                pos.x = pos.x + 1;
                steps++;
                logAction(dir);
                break;

            case "up":
                if (adjacentTile(dir, pos) == wallTile) {
                    logAction("object");
                    break;
                }

                if (adjacentTile(dir, pos) == exitTile) {
                    mapArray[pos.y][pos.x] = pathTile;
                    pos.y = pos.y - 1;
                    steps++;
                    logAction(dir);
                    setWin();
                    break;
                }

                mapArray[pos.y][pos.x] = pathTile;
                pos.y = pos.y - 1;
                steps++;
                logAction(dir);
                break;

            case "down":
                if (adjacentTile(dir, pos) == wallTile) {
                    logAction("object");
                    break;
                }

                if (adjacentTile(dir, pos) == exitTile) {
                    mapArray[pos.y][pos.x] = pathTile;
                    pos.y = pos.y + 1;
                    steps++;
                    logAction(dir);
                    setWin();
                    break;
                }

                mapArray[pos.y][pos.x] = pathTile;
                pos.y = pos.y + 1;
                steps++;
                logAction(dir);
                break;
        }

        if (!(oldPos.y === pos.y && oldPos.x === pos.x)) {
            map.children[getChildNum(oldPos.y, oldPos.x)].textContent =
                pathTile;
        }

        mapArray[pos.y][pos.x] = player;
        map.children[getChildNum(pos.y, pos.x)].textContent = player;

        setVisibleTiles();
        updateSteps();
    }
};

document.addEventListener("keydown", (event) => {
    if (!keyDown) {
        lastKey = event.key;

        switch (event.key) {
            case "ArrowLeft":
            case "a":
            case "A":
                movePlayer("left");
                keyDown = true;
                break;
            case "ArrowRight":
            case "d":
            case "D":
                movePlayer("right");
                keyDown = true;
                break;
            case "ArrowUp":
            case "w":
            case "W":
                movePlayer("up");
                keyDown = true;
                break;
            case "ArrowDown":
            case "s":
            case "S":
                movePlayer("down");
                keyDown = true;
                break;
        }
    }
});

document.addEventListener("keyup", (event) => {
    if (event.key === lastKey) keyDown = false;
});

buttonLeft.addEventListener("click", (event) => {
    movePlayer("left");
});
buttonRight.addEventListener("click", (event) => {
    movePlayer("right");
});
buttonUp.addEventListener("click", (event) => {
    movePlayer("up");
});
buttonDown.addEventListener("click", (event) => {
    movePlayer("down");
});

movePlayer("start");
printMap();
setVisibleTiles();
