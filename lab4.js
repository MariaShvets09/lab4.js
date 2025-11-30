// Інтегрування методом лівих прямокутників (for)
const leftRectIntegral = (f, a, b, n) => {
    let h = (b - a) / n;
    let sum = 0;
    for (let i = 0; i < n; i++) {
        let x = a + i * h;
        sum += f(x);
    }
    return sum * h;
};
const res1 = leftRectIntegral(x => x*x, 0, 3, 1000);
console.log("1) Інтеграл (left rectangles) =", res1);

// Інтегрування методом правих прямокутників (while)
const rightRectIntegral = (f, a, b, n) => {
    let h = (b - a) / n;
    let sum = 0;
    let i = 1;
    while (i <= n) {
        let x = a + i * h;
        sum += f(x);
        i++;
    }
    return sum * h;
};
const res2 = rightRectIntegral(x => Math.sin(x), 0, Math.PI, 1000);
console.log("2) Інтеграл (right rectangles) =", res2);

// Інтегрування методом трапецій (do-while)
const trapezoidIntegral = (f, a, b, n) => {
    let h = (b - a) / n;
    let sum = (f(a) + f(b)) / 2;
    let i = 1;
    do {
        let x = a + i * h;
        sum += f(x);
        i++;
    } while (i < n);
    return sum * h;
};
const res3 = trapezoidIntegral(x => Math.cos(x), 0, Math.PI/2, 1000);
console.log("3) Інтеграл (trapezoid) =", res3);

// Інтегрування по набору точок (for-in)
const data = {
    p1: { x: 0,    y: 1 },
    p2: { x: 0.5,  y: 2 },
    p3: { x: 1.0,  y: 3 },
    p4: { x: 1.5,  y: 2 },
    p5: { x: 2.0,  y: 1 }
};
let integral = 0;
let keys = Object.keys(data);
for (let i in keys) {
    let k = Number(i);
    if (k === keys.length - 1) break;
    let A = data[keys[k]];
    let B = data[keys[k+1]];
    integral += (A.y + B.y) * (B.x - A.x) / 2;
}
console.log("4) Інтеграл з об’єкта =", integral);

// Метод Сімпсона (for-of з масивом)
const simpsonIntegral = (f, a, b, n) => {
    if (n % 2 !== 0) n++;
    let h = (b - a) / n;
    let values = [];
    for (let i = 0; i <= n; i++) {
        values.push(f(a + i * h));
    }
    let sum = values[0] + values[values.length - 1];
    let index = 1;
    for (let val of values.slice(1, -1)) {
        sum += val * (index % 2 === 0 ? 2 : 4);
        index++;
    }
    return (h / 3) * sum;
};
const res5 = simpsonIntegral(x => Math.sqrt(x), 0, 4, 1000);
console.log("5) Інтеграл (Simpson) =", res5);