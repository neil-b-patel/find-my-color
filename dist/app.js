const leftBtn = document.getElementById('left-btn');
const rightBtn = document.getElementById('right-btn');
let [leftRed, leftGreen, leftBlue] = [0, 0, 0];
let [rightRed, rightGreen, rightBlue] = [0, 0, 0];
leftBtn.addEventListener('click', () => {
    ;
    [leftRed, leftGreen, leftRed] = getRandomColor();
    leftBtn.querySelector('button').style.backgroundColor = `rgb(${leftRed}, ${leftGreen}, ${leftBlue})`;
    leftBtn.querySelector('p').innerText = rgbToHex(leftRed, leftGreen, leftBlue);
});
rightBtn.addEventListener('click', () => {
    ;
    [rightRed, rightGreen, rightRed] = getRandomColor();
    rightBtn.querySelector('button').style.backgroundColor = `rgb(${rightRed}, ${rightGreen}, ${rightBlue})`;
    rightBtn.querySelector('p').innerText = rgbToHex(rightRed, rightGreen, rightBlue);
});
const getRandomColor = () => {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    return [r, g, b];
};
const componentToHex = (c) => {
    var hex = c.toString(16);
    return hex.length == 1 ? '0' + hex : hex;
};
const rgbToHex = (r, g, b) => {
    return `#${componentToHex(r)}${componentToHex(g)}${componentToHex(b)}`.toLocaleUpperCase();
};
const hexToRgb = (hex) => {
    var result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result
        ? {
            r: parseInt(result[1], 16),
            g: parseInt(result[2], 16),
            b: parseInt(result[3], 16),
        }
        : null;
};
export {};
