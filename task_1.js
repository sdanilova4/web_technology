let username = "my name"
let bonusBalance = 1000

console.log("Пользователь " + username);
console.log("Баланс " + bonusBalance);

const pointsPerPurchase = 50;
const pointsBurnedPerDay = 3;

for (let day = 1; day <= 7; day++) {
  if (day % 2 !== 0) {
    bonusBalance += pointsPerPurchase;
  }
  bonusBalance -= pointsBurnedPerDay;
}

console.log(bonusBalance)