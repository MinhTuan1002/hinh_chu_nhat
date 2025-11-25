class Rectangle {
    constructor(length, width) {
        this.length = length;
        this.width = width;
    }

    getArea() {
        return this.length * this.width;
    }

    getPerimeter() {
        return (this.length + this.width) * 2;
    }

    draw() {
        let canvas = document.getElementById("canvas");
        let ctx = canvas.getContext("2d");

        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = "lightblue";
        ctx.fillRect(20, 20, this.length, this.width);
    }
}

let rect = null;
function createRect() {
    let l = +document.getElementById("length").value;
    let w = +document.getElementById("width").value;

    rect = new Rectangle(l, w);

    document.getElementById("info").innerHTML =
        "Diện tích: " + rect.getArea() +
        " | Chu vi: " + rect.getPerimeter();

    rect.draw();
}

function changeSize() {
    if (!rect) {
        alert("Bạn chưa tạo hình chữ nhật!");
        return;
    }

    let newL = +document.getElementById("length").value;
    let newW = +document.getElementById("width").value;

    rect.length = newL;
    rect.width = newW;

    document.getElementById("info").innerHTML =
        "Diện tích: " + rect.getArea() +
        " | Chu vi: " + rect.getPerimeter();

    rect.draw();
}