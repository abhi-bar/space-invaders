// with default values

export class Bot {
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

