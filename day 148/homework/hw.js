//1

let products = [
  "Laptop",
  "Phone",
  "Tablet",
  "Headphones",
  "Monitor",
  "Keyboard",
  "Mouse",
  "Smartwatch"
]

let prices = [2500, 1200, 800, 150, 900, 100, 50, 300]

let quantities = [5, 12, 3, 20, 0, 15, 30, 8]

products.forEach((product, index) => {
    console.log(product, prices[index], quantities[index])
})

let newPrices = prices.map(price => price * 1.15)
console.log(newPrices)

let expensive = products.filter((index1) => prices[index1] > 500)
console.log(expensive)

let moreThanFive = products.filter((index2) => quantities[index2] > 5)
console.log(moreThanFive)

let firstProduct = products.find((index3) => prices[index3] > 1000)
console.log(firstProduct)

let zeroIndex = quantities.findIndex(quantity => quantity === 0)
console.log(zeroIndex)

let hasExpensive = prices.some(price1 => price1 > 2000)
console.log(hasExpensive)

let allAvailable = quantities.every(quantity => quantity > 0)
console.log(allAvailable)

//2


let students = [
  "Goga",
  "Nika",
  "Saba",
  "Dachi",
  "Ana",
  "Luka",
  "Mariam",
  "Giorgi"
]


let scores = [95, 67, 42, 88, 100, 55, 73, 35]

let attendance = [90, 75, 60, 95, 100, 80, 85, 50]


students.forEach((student, index4) => {
  console.log(
    student,
    "Score:", scores[index4],
    "Attendance:", attendance[index4] + "%"
  )
})


let bonusScores = scores.map(score => score + 5)
console.log("Bonus scores:", bonusScores)


let highScores = students.filter((index5) => {
  return scores[index5] > 70
})
console.log("Scores above 70:", highScores)


let highAttendance = students.filter((index6) => {
  return attendance[index6] > 80
})
console.log("Attendance above 80%:", highAttendance)


let firstHighScore = students.find((index7) => {
  return scores[index7] > 90
})
console.log("First score above 90:", firstHighScore)


let lowScoreIndex = scores.findIndex(score => score < 50)
console.log("Index of score below 50:", lowScoreIndex)


let has100 = scores.some(score => score === 100)
console.log("Has 100 points:", has100)


let allAbove50 = scores.every(score => score > 50)
console.log("Everyone has above 50:", allAbove50)


let allAttendanceAbove60 = attendance.every(value => value > 60)
console.log("Everyone has attendance above 60%:", allAttendanceAbove60)


//3


let movies = [
  "Interstellar",
  "Inception",
  "Avatar",
  "Titanic",
  "Joker",
  "Gladiator",
  "Coco",
  "Batman"
]

let prices1 = [25, 20, 30, 15, 18, 22, 12, 28]

let availableSeats = [0, 12, 5, 20, 8, 3, 15, 0]

let ratings = [9.2, 8.8, 7.9, 7.5, 8.4, 8.6, 8.1, 9.0]

movies.forEach((movie, index8) => {
  console.log(movie, prices1[index8], availableSeats[index8], ratings[index8])
})

let increasedPrices = prices1.map(price => price * 1.2)
console.log(increasedPrices)

let highRatedMovies = movies.filter((index9) => ratings[index9] > 8.5)
console.log(highRatedMovies)

let moviesWithSeats = movies.filter((index10) => availableSeats[index10] > 5)
console.log(moviesWithSeats)

let cheapMovie = movies.find((index11) => prices1[index11] < 20)
console.log(cheapMovie)

let soldOutIndex = availableSeats.findIndex(seats => seats === 0)
console.log(soldOutIndex)

let hasHighRating = ratings.some(rating => rating > 9)
console.log(hasHighRating)

let allPricesAbove10 = prices1.every(price => price > 10)
console.log(allPricesAbove10)

let allHaveSeats = availableSeats.every(seats => seats > 0)
console.log(allHaveSeats)


//4



let teams = [
  "Real Madrid",
  "Barcelona",
  "Manchester City",
  "Liverpool",
  "Arsenal",
  "Bayern",
  "PSG",
  "Inter"
]

let points = [75, 68, 82, 70, 65, 77, 60, 73]

let goals = [60, 55, 72, 58, 49, 63, 52, 57]

let wins = [24, 21, 26, 22, 20, 23, 18, 22]

teams.forEach((team, index12) => {
  console.log(team, points[index12], goals[index12], wins[index12])
})

let bonusPoints = points.map(point => point + 3)
console.log(bonusPoints)

let highPoints = teams.filter((index13) => points[index13] > 70)
console.log(highPoints)

let highGoals = teams.filter((index14) => goals[index14] > 60)
console.log(highGoals)

let firstTeam = teams.find((index15) => points[index15] > 75)
console.log(firstTeam)

let lowestPointsIndex = points.findIndex(point => point === 60)
console.log(lowestPointsIndex)

let hasMoreWins = wins.some(win => win > 25)
console.log(hasMoreWins)

let allHaveMoreThan50Goals = goals.every(goal => goal > 50)
console.log(allHaveMoreThan50Goals)

let allHaveAtLeast18Wins = wins.every(win => win >= 18)
console.log(allHaveAtLeast18Wins)



//5



let games = [
  "Minecraft",
  "GTA V",
  "Fortnite",
  "FIFA",
  "Valorant",
  "Roblox",
  "Cyberpunk",
  "The Witcher"
]

let prices2 = [30, 40, 0, 50, 0, 0, 60, 45]

let ratings1 = [9.0, 9.5, 8.2, 7.8, 8.7, 7.5, 8.9, 9.3]

let downloads = [1000, 950, 2000, 800, 1500, 3000, 600, 750]

games.forEach((game, index16) => {
  console.log(game, prices[index16], ratings1[index16], downloads[index16])
})

let increasedRatings = ratings1.map(rating => rating + 0.5)
console.log(increasedRatings)

let highRatedGames = games.filter((index17) => ratings1[index17] > 8.5)
console.log(highRatedGames)

let freeGames = games.filter((index18) => prices[index18] === 0)
console.log(freeGames)

let popularGames = games.filter((index19) => downloads[index19] > 1000)
console.log(popularGames)

let firstHighRatedGame = games.find((index20) => ratings1[index20] > 9)
console.log(firstHighRatedGame)

let freeGameIndex = prices.findIndex(price => price === 0)
console.log(freeGameIndex)

let hasMoreDownloads = downloads.some(download => download > 2500)
console.log(hasMoreDownloads)

let allRatingsAbove7 = ratings1.every(rating => rating > 7)
console.log(allRatingsAbove7)

let allDownloadsAbove500 = downloads.every(download => download > 500)
console.log(allDownloadsAbove500)
