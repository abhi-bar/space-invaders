// import { Bot } from "./bot.js";

class Bot {
    constructor({
        shape,
        health = 100,
        accelaration = 1,
        direction = "left",
        position = { x: 0, y: 0 },
    }) {
        this._shape = shape;
        this.health = health;
        this.accelaration = accelaration;
        this.direction = direction;
        this.position = position;
    }

    // GET
    get shape() {
        return this._shape;
    }

    // SET
    set shape(value) {
        if (!value) {
            throw new Error("Shape cannot be empty");
        }
        this._shape = value;
    }
}

// crete a 2*2 grid
// Initialization
const matrix = Array.from({ length: 20 }, () =>
    Array.from({ length: 16 }, () => new Bot({ shape: "-" }))
);

// Print out matrix
// for (let i = 0; i < 5; i++) {
//     console.log(JSON.stringify(matrix[i]));
// }

// Initialiaze bots
for (let i = 0; i < 5; i++) {
    for (let j = 6; j < 10; j++) {
        matrix[i][j].shape = "X";
    }
}

// for (let i = 0; i < 5; i++) {
//     matrix[i].map((bot) => {
//         process.stdout.write(` ${bot.shape} `);
//     });
//     console.log("");
// }

let gameOver = false;

let direction = "left";
let accelarationms = 1500;

let count = 400;

function run(grid) {
    // for each call print once
    // for (let i = 0; i < matrix.length; i++) {
    //     matrix[i].map((bot) => {
    //         process.stdout.write(` ${bot.shape} `);
    //     });
    //     console.log("");
    // }

    for (let i = 0; i < matrix.length; i++) {
        let row = "";

        matrix[i].forEach((bot) => {
            row += ` ${bot.shape} `;
        });

        console.log(row);
    }


    count--;
    console.log(count);

    accelarationms = calculateAcc(accelarationms);
    direction = calculateDirection(grid);

    try {
        internalRun(grid, direction);
    } catch (e) {
        console.error(e);
    }

    // internalRun(grid, direction)

    if (count > 0) {
        setTimeout(() => run(grid), accelarationms);
    }
}

// Run this
async function internalRun(grid, direction) {
    if (direction == "left") {
        // left shift
        leftShift(grid);
    } else {
        // right shift
        rightShift(grid);
    }
}

// Calculate Accelaration
function calculateAcc(accelaration, grid) {
    // Calculate acc based on no of blocks left

    // set a limit (since too much accelaration will make it not work correctly)
    return accelaration > 700 ? accelaration * 0.95 : accelaration;
}

// Calculate Direction
function calculateDirection(grid) {
    if (direction == "left") {
        // find position of left most element
        if (leftMost(grid)) {
            // go right
            return "right";
        } else {
            // go left
            return "left";
        }
    } else {
        // find position of right most element
        if (rightMost(grid)) {
            // go left
            return "left";
        } else {
            // go right
            return "right";
        }
    }
}

// funtion to find position of leftmost bot
function leftMost(grid) {
    var position = 99;

    for (var j = 0; j < 16; j++) {
        for (var i = 0; i < 5; i++) {
            if (grid[i][j].shape == "X") {
                position = Math.min(position, j);
            }
        }
    }

    return position == 0;
}

// funtion to find positon of rightmost bot
function rightMost(grid) {
    var position = -1;

    for (var j = 0; j < 16; j++) {
        for (var i = 0; i < 5; i++) {
            if (grid[i][j].shape == "X") {
                position = Math.max(position, j);
            }
        }
    }
    return position == 15;
}

// funtion to left shift element
function leftShift(grid) {
    // limiting the movement for only bots
    for (let i = 0; i < 5; i++) {
        for (let j = 0; j < grid[0].length - 1; j++) {
            grid[i][j].shape = grid[i][j + 1].shape;
        }
        grid[i][grid[0].length - 1].shape = "-";
    }
}

// funtion to right shift element
function rightShift(grid) {
    for (let i = 0; i < 5; i++) {
        for (let j = grid[0].length - 1; j > 0; j--) {
            grid[i][j].shape = grid[i][j - 1].shape;
        }
        grid[i][0].shape = "-";
    }
}

// Player position
// row , col
let player = 8;

function establishPlayer(grid) {
    let x = grid.length-1;
    let y = player - 1;
    console.log(x, " ", y);
    grid[x][y].shape = "🍑";
}

function mvRight(grid) {
    if (player < grid[0].length - 1) {
        let x = grid.length-1;
        let currentLocation  = player;
        player = player + 1;

        grid[x][player].shape = "🍑";
        grid[x][currentLocation].shape = "-";        
    }
}

function mvLeft(grid) {
    if (player > 0) {
        let x = grid.length-1;
        let currentLocation = player;
        player = player - 1

        grid[x][player].shape = "🍑";
        grid[x][currentLocation].shape = "-";
    }
}

// Move the player to either left or right
document.addEventListener("keyup", (evt)=>{
    if(evt.key === "A" || evt.key === "a" ){
        // move player left
        mvLeft(matrix)
    }
    if(evt.key === "D" || evt.key === "d"){
        // move player right
        mvRight(matrix)
    }
})

establishPlayer(matrix);
run(matrix);
