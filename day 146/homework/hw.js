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

let mapped = names.map(name => name.toUpperCase())

names.forEach(name => {
    console.log(name, name.length)
})

let index3 = names.findIndex(name => name === "Mariam")


//6

let numbers3 = [14, 25, 36, 47, 58, 69, 72, 83, 94, 105]

let filtered4 = numbers.filter(num8 => num8 % 2 === 0)

let mapped2 = filtered.map(num9 => num9 * 2)

let filtered2 = mapped.filter(num10 => num10 > 100)

filtered2.forEach(num11 => {
    console.log(num11)
})

let index4 = numbers.findIndex(num12 => num12 > 70)


