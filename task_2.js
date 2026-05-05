const messages = [
  "Пойдем гулять в парк?",
  "Кажется, дождь собирается. Лучше пойдем в кино!",
  "Давай, сегодня как раз вышел новый фильм.",
  "Встречаемся через час у кинотеатра.",
]

for (let i = 0; i < messages.length; i++) {
  let author = i % 2 === 0 ? "Друг" : "Вы"
  console.log(`${author}: ${messages[i]}`)
}

const searchQuery = "кино";
console.log("\n", searchQuery, " встречается в сообщениях:");
for (let i = 0; i < messages.length; i++) {
  if (messages[i].includes(searchQuery)) {
    console.log(messages[i])
  }
}