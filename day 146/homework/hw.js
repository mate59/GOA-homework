//1

let numbers = [12, 45, 8, 23, 67, 90, 34, 15, 52, 100]


let newNumbers = numbers.filter(num => {
    return num > 30
})
console.log(newNumbers)




let doubled = numbers.map(num => {
    return num * 3
})






numbers.forEach(num => {
    if (num % 2 === 0) {
        console.log(num + "Even")
    } else {
        console.log(num + "Odd")
    }
})




let index = numbers.findIndex(num => {
    return num === 67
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
