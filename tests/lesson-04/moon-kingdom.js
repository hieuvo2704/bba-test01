const characters = [
    { name: "Mario", level: 25, health: 299 },
    { name: "Hieu", level: 28, health: 300 },
    { name: "Han", level: 30, health: 350 },
    { name: "Minh", level: 33, health: 330 }
];

const characterPowerUp = characters.map((char) => {
    return {
        name: char.name.toUpperCase(),
        level: char.level * 2,
        health: char.health * 3
    }
});

// console.log(characterPowerUp);

console.log("Powering up the below characters:")

characters.forEach(user => {
    console.log(`name: ${user.name} - level: ${user.level} - health: ${user.health}`)
})
console.log("\n");

const possibleWinner = characterPowerUp.filter(
    (char => char.health > 1000)
);

// console.log(possibleWinner);

possibleWinner.forEach(winner => {
    console.log(`Possoble winner is: ${winner.name} (level: ${winner.level} - health: ${winner.health})`, "\n")
})

const players = [
    { name: "Mario", score: 1500 },
    { name: "Hieu", score: 2100 },
    { name: "Han", score: 2000 },
    { name: "Minh", score: 2500 },
    { name: "Khoi", score: 2200 }
];

const printLeaderBoard = players.sort((a, b) => b.score - a.score)

// console.log(printLeaderBoard);

console.log("Leader Board:")

function getMedal(index) {
    if (index === 0) { return "🥇" };
    if (index === 1) { return "🥈" };
    if (index === 2) { return "🥉" }
    else return " ";
}

players.forEach((players, index) => {
    const medal = getMedal(index);
    const rank = index + 1;
    console.log(`${medal} ${rank}. ${players.name} - ${players.score}`)
})