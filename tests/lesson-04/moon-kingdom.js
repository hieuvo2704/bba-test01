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
}, console.log("Powering up the characters below:"));

console.log(characterPowerUp);

const possibleWinner = characterPowerUp.filter((char => char.health > 1000), console.log("Possible winner:"));

console.log(possibleWinner);

console.log(`Possible winner: ${possibleWinner.toString()}`);

const players = [
    { name: "Mario", score: 1500 },
    { name: "Hieu", score: 2100 },
    { name: "Han", score: 2000 },
    { name: "Minh", score: 2500 }
];

const printLeaderBoard = players.sort((a, b) => b.score - a.score)
console.log(printLeaderBoard)
