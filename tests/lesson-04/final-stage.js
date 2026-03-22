function findPairsDivisibleBy17() {
    let count = 0;
    for (let a = 1; a <= 100; a++) {
        for (let b = 2; b < 100; b++) {
            let sum = a + b;
            if (sum % 17 === 0) {
                console.log(`[(${a},${b}) = ${sum}] là cặp số hợp lệ vì chia hết cho 17`);
                count++;
            }
        }
    }
    console.log(`Tổng cộng ${count} cặp`);
}

findPairsDivisibleBy17();