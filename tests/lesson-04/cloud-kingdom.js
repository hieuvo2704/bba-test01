const playerName = "Mario";
const currentLives = 3;
// let coins = [25, 30
const level_1 = 25;
const level_2 = 30;
const level_3 = 45;

const sum = level_1 + level_2 + level_3;
console.log(`tổng coin của 3 levels là: ${sum}`);

const average = sum / 3;
console.log(`Giá trị trung bình coins của 3 levels là: ${average}`);

const remainder = sum % 3;
console.log(`Số coin còn dư là: ${remainder}`);

// function sum(coins) {
//     let total = 0;
//     for (let i = 0; i < coins.length; i++) {
//         total += coins[i];
//     }
//     return total;
// }

// function average(total, coins) {
//     return total / coins.length;
// }

// function printRemainder(coins) {
//     const total = sum(coins);
//     const remainder = total % 3;
//     console.log(`Số coin dư là: ${remainder}`);
// }

// function printAverage(coins) {
//     const total = sum(coins);
//     const trungBinh = average(total, coins);
//     console.log(`Giá trị trung bình coins của 3 levels là: ${trungBinh}`);
// }

// printAverage(coins);
// printRemainder(coins);
