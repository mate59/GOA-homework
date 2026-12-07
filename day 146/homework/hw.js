//1

let numbers = [12, 45, 8, 23, 67, 90, 34, 15, 52, 100]


let newNumbers = numbers.filter(num1 => {
    return num1 > 30
})
console.log(newNumbers)



let doubled = numbers.map(num2 => {
    return num2 * 3
})



numbers.forEach(num3 => {
    if (num3 % 2 === 0) {
        console.log(num3 + "Even")
    } else {
        console.log(num3 + "Odd")
    }
})



let index = numbers.findIndex(num4 => {
    return num4 === 67
})
console.log(index)




//2


let prices = [120, 450, 80, 900, 250, 1500, 60, 700]


let newPrices = prices.filter(price => {
    return price > 200
})
console.log(newPrices)




let added = prices.map(price => {
    return price + 50
})
console.log(added)




prices.forEach(price => {
    if (price > 500) {
        console.log(price, "Expensive")
    } else {
        console.log(price, "Cheap")
    }
})




let index1 = prices.findIndex(price => {
    return price === 900
})



//3



let scores = [45, 90, 67, 32, 100, 78, 55, 88, 20]


let newScores = scores.filter(score => {
    return score > 60
})
console.log(newScores)


let added1 = scores.map(score => {
    return score + 10
})
console.log(added1)


scores.forEach(score => {
    if (score >= 50) {
        console.log(score + " Passed")
    } else {
        console.log(score + " Failed")
    }
})


let index2 = scores.findIndex(score => {
    return score === 100
})
console.log(index2)


//4


let numbers4 = [3, 7, 12, 18, 21, 25, 30, 35, 40, 50]

let filtered = numbers.filter(num5 => num5 % 5 === 0)

let mapped1 = numbers4.map(num6 => num6 * num6)

numbers4.forEach((num7) =>{
    console.log(num7 * 3)
})


//5


let names = [
    "Giorgi",
    "Ana",
    "Nika",
    "Alexander",
    "Mariam",
    "Luka",
    "Gabrieli"
]

let filtered1 = names.filter(name => name.length > 5)

let mapped = names.map(name1 => name1.toUpperCase())

names.forEach(name2 => {
    console.log(name2, name2.length)
})

let index3 = names.findIndex(name3 => name3 === "Mariam")


//6

let numbers3 = [14, 25, 36, 47, 58, 69, 72, 83, 94, 105]

let filtered4 = numbers.filter(num8 => num8 % 2 === 0)

let mapped2 = filtered.map(num9 => num9 * 2)

let filtered2 = mapped.filter(num10 => num10 > 100)

filtered2.forEach(num11 => {
    console.log(num11)
})

let index4 = numbers.findIndex(num12 => num12 > 70)



//7

let numbers1 = [15, 28, 33, 42, 56, 67, 72, 85, 94, 105, 120, 135]

let filtered3 = numbers.filter(num13 => num13 % 3 === 0 || num13 % 5 === 0)

let mapped3 = filtered3.map(num14 => num14 * 4)

let filteredmore = mapped3.filter(num15 => num15 > 100)

let finalList = mapped3.forEach(num16 => {
    console.log(num16)
})

let finalList1 = numbers1.findIndex(num17 => num17 > 100)


//8


let names2 = [
  "Giorgi", "Ana", "Alexander", "Nika",
  "Mariam", "Luka", "Gabrieli", "Dato",
  "Sandro", "Elene"
]

let filtered5 = names.filter(name4 => name4.length > 5)

let mapped5 = filtered.map(name5 => name5.toUpperCase())

let finalList2 = mapped.filter(name6 => name6.startsWith("A"))

finalArray.forEach(name7 => {
    console.log(name7, name7.length)
})

let index5 = names.findIndex(name8 => name8.length < 4)

console.log(index)


//9

let firstGroup = [12, 45, 67, 80, 23]
let secondGroup = [90, 34, 56, 100, 15]

let combined = firstGroup.concat(secondGroup)

let filtered6 = combined.filter(num18 => num18 > 40)

let mapped6 = filtered6.map(num19 => num19 * 3)

let finalArray = mapped6.filter(num20 => num20 < 150)

finalArray.forEach(num22 => {
    console.log(num22)
})

let index6 = combined.findIndex(num23 => num23 > 50)


//10


let numbers7 = [17, 24, 35, 42, 51, 68, 73, 84, 95, 102, 115, 126, 139, 150]

let filtered7 = numbers.filter(num24 => num24 % 2 === 0 || num24 % 3 === 0)

let squared = filtered.map(num25 => num25 * num25)

let greater = squared.filter(num26 => num26 > 1000)

let subtracted = greater.map(num27=> num27 - 500)

let finalArray7 = subtracted.filter(num28 => num28 % 2 === 0)

finalArray.forEach(num29 => num29)

let index7 = numbers.findIndex(num30 => num30 > 100)


//11


let numbers8 = [12, 25, 8, 40, 15, 30]

let sum = numbers.reduce((total, num) => total + num, 0)