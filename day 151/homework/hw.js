//1


let student = {
    firstName: "Goga",
    lastName: "Chalauri",
    age: 17,
    city: "Tbilisi",
    grade: 10,
    average: 9.5,
    isActive: true,
    school: "Public School"
}


for (let key in student) {
    console.log(key, student[key])
}

for (let key in student) {
    if (typeof student[key] === "string") {
        console.log(student[key])
    }
}

for (let key in student) {
    if (typeof student[key] === "number") {
        console.log(student[key])
    }
}


let count = 0

for (let key in student) {
    if (typeof student[key] === "string") {
        count++
    }
}

console.log(count)

let max = -Infinity

for (let key in student) {
    if (typeof student[key] === "number" && student[key] > max) {
        max = student[key]
    }
}

console.log(max)

student.age = 18

student.hobby = "Football"

delete student.school

console.log(student)


//2


let player = {
    username: "Shadow",
    level: 15,
    health: 100,
    coins: 750,
    weapon: "Sword",
    isAlive: true,
    speed: 20,
    experience: 450
}

for (let key in player) {
    console.log(key, player[key])
}

for (let key in player) {
    if (typeof player[key] === "number") {
        console.log(player[key])
    }
}

let sum = 0

for (let key in player) {
    if (typeof player[key] === "number") {
        sum += player[key]
    }
}

console.log(sum)

let min = Infinity

for (let key in player) {
    if (typeof player[key] === "number" && player[key] < min) {
        min = player[key]
    }
}

console.log(min)

let count1 = 0

for (let key in player) {
    if (typeof player[key] === "number") {
        count1++
    }
}

console.log(count)

player.armor = "Diamond"

player.health = 80

delete player.weapon

console.log(player)

//3

let restaurant = {
    name: "Food House",
    city: "Tbilisi",
    tables: 15,
    workers: 8,
    isOpen: true,
    rating: 4.8,
    phone: "555123456",
    dailyIncome: 2500,
    delivery: false
}

for (let key in restaurant) {
    console.log(key, restaurant[key])
}

for (let key in restaurant) {
    if (typeof restaurant[key] === "boolean") {
        console.log(restaurant[key])
    }
}

for (let key in restaurant) {
    if (typeof restaurant[key] === "number") {
        console.log(restaurant[key])
    }
}

let sum1 = 0

for (let key in restaurant) {
    if (typeof restaurant[key] === "number") {
        sum1 += restaurant[key]
    }
}

console.log(sum1)

for (let key in restaurant) {
    if (typeof restaurant[key] === "number" && restaurant[key] > 10) {
        console.log(restaurant[key])
    }
}

let count2 = 0

for (let key in restaurant) {
    if (typeof restaurant[key] === "boolean") {
        count2++
    }
}

console.log(count)

restaurant.country = "Georgia"

restaurant.dailyIncome = 3500

delete restaurant.phone

console.log(restaurant)


//4


let data = {
    name: "Goga",
    age: 17,
    city: "Tbilisi",
    score1: 85,
    score2: 95,
    score3: 70,
    isStudent: true,
    isWorking: false,
    hobby: "Programming",
    experience: 2
}

for (let key in data) {
    console.log(key, data[key])
}

let stringCount = 0
let numberCount = 0
let booleanCount = 0

for (let key in data) {
    if (typeof data[key] === "string") {
        stringCount++
    }

    if (typeof data[key] === "number") {
        numberCount++
    }

    if (typeof data[key] === "boolean") {
        booleanCount++
    }
}

console.log(stringCount)
console.log(numberCount)
console.log(booleanCount)

let sum2 = 0

for (let key in data) {
    if (typeof data[key] === "number") {
        sum2 += data[key]
    }
}

console.log(sum2)

let max1 = -Infinity

for (let key in data) {
    if (typeof data[key] === "number" && data[key] > max1) {
        max1 = data[key]
    }
}

console.log(max)

let min1 = Infinity

for (let key in data) {
    if (typeof data[key] === "number" && data[key] < min1) {
        min1 = data[key]
    }
}

console.log(min1)

for (let key in data) {
    if (typeof data[key] === "number" && data[key] > 80) {
        console.log(key, data[key])
    }
}

data.country = "Georgia"

data.score2 = 100

delete data.isWorking

console.log(data)

//5

let school = {
    name: "Future School",
    city: "Tbilisi",
    studentCount: 850,
    teacherCount: 45,
    room1: 25,
    room2: 30,
    room3: 28,
    isOpen: true,
    director: "Giorgi",
    schoolAge: 15
}

for (let key in school) {
    console.log(key, school[key])
}

for (let key in school) {
    if (key.endsWith("Count")) {
        console.log(key, school[key])
    }
}

for (let key in school) {
    if (key.includes("room")) {
        console.log(key, school[key])
    }
}

for (let key in school) {
    if (typeof school[key] === "number") {
        console.log(key, school[key])
    }
}

for (let key in school) {
    if (key.includes("o")) {
        console.log(key, school[key])
    }
}

let count3 = 0

for (let key in school) {
    if (key.startsWith("s")) {
        count3++
    }
}

console.log(count)

let sum3 = 0

for (let key in school) {
    if (key.startsWith("room")) {
        sum3 += school[key]
    }
}

console.log(sum3)


//6


let shop = {
    name: "Tech World",
    city: "Batumi",
    phone: "555123456",
    laptopPrice: 2500,
    phonePrice: 1800,
    mousePrice: 100,
    keyboardPrice: 200,
    isOpen: true,
    owner: "Nika",
    workers: 12
}

for (let key in shop) {
    console.log(key, shop[key])
}

for (let key in shop) {
    if (key.includes("Price")) {
        console.log(key, shop[key])
    }
}

for (let key in shop) {
    if (key.endsWith("Price") && shop[key] > 500) {
        console.log(key, shop[key])
    }
}

for (let key in shop) {
    if (key.includes("o")) {
        console.log(key, shop[key])
    }
}

let count4 = 0

for (let key in shop) {
    if (typeof shop[key] === "string") {
        count4++
    }
}

console.log(count4)

let sum4 = 0

for (let key in shop) {
    if (key.endsWith("Price")) {
        sum4 += shop[key]
    }
}

console.log(sum4)

shop.monitorPrice = 900

shop.mousePrice = 150

console.log(shop)


//7


let player = {
    username: "Shadow",
    level: 25,
    health: 100,
    maxHealth: 150,
    coins: 500,
    weapon: "Sword",
    weaponLevel: 5,
    isAlive: true,
    armor: "Diamond",
    armorLevel: 8,
    speed: 20
}

for (let key in player) {
    console.log(key, player[key])
}

for (let key in player) {
    if (key.includes("Level")) {
        console.log(key, player[key])
    }
}

for (let key in player) {
    if (key.startsWith("w")) {
        console.log(key, player[key])
    }
}

for (let key in player) {
    if (key.includes("Health") && typeof player[key] === "number") {
        console.log(key, player[key])
    }
}

let count5 = 0

for (let key in player) {
    if (key.endsWith("Level")) {
        count5++
    }
}

console.log(count5)

let sum5 = 0

for (let key in player) {
    if (key.includes("Level") && typeof player[key] === "number") {
        sum5 += player[key]
    }
}

console.log(sum5)

for (let key in player) {
    if (typeof player[key] === "boolean") {
        console.log(key, player[key])
    }
}

player.damage = 75

delete player.armor

console.log(player)


//8


let data = {
    firstName: "Goga",
    lastName: "Chalauri",
    age: 17,
    score1: 85,
    score2: 95,
    score3: 65,
    exam1: 90,
    exam2: 75,
    isStudent: true,
    isWorking: false,
    city: "Tbilisi",
    courseName: "JavaScript",
    coursePrice: 500,
    courseDuration: 6
}

for (let key in data) {
    console.log(key, data[key])
}

for (let key in data) {
    if (key.includes("score")) {
        console.log(key, data[key])
    }
}

for (let key in data) {
    if (key.includes("exam")) {
        console.log(key, data[key])
    }
}

let scoreSum = 0

for (let key in data) {
    if (key.startsWith("score")) {
        scoreSum += data[key]
    }
}

console.log(scoreSum)

let examSum = 0

for (let key in data) {
    if (key.startsWith("exam")) {
        examSum += data[key]
    }
}

console.log(examSum)

for (let key in data) {
    if (key.endsWith("Name")) {
        console.log(key, data[key])
    }
}

for (let key in data) {
    if (typeof data[key] === "string" && key.includes("c")) {
        console.log(key, data[key])
    }
}

let count6 = 0

for (let key in data) {
    if (typeof data[key] === "number") {
        count6++
    }
}

console.log(count6)

let sCount = 0

for (let key in data) {
    if (key.includes("s")) {
        sCount++
    }
}

console.log(sCount)

data.country = "Georgia"

data.coursePrice = 700

delete data.isWorking

console.log(data)