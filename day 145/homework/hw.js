//1

let numbers = [5, 10, 15, 20, 25]

numbers.forEach((name) =>{
    console.log(name)
}
)

//2

let numbers1 = [2, 4, 6, 8, 10]

numbers.forEach((name1) =>{
    console.log(name1 * 2)
})

//3

let names = ["nika", "ana", "giorgi", "mariam"]

names.forEach((name2) =>{
    console.log(name2.toUpperCase())
})

//4

let prices = [100, 250, 400, 150, 300]

prices.forEach((name3) =>{
    console.log(name3 + 50)
})

//5

let numbers3 = [12, 7, 24, 9, 16, 31, 40]

numbers3.forEach(num =>{
    if (num % 2 === 0) {
        console.log(num)
    }
})

//6

let scores = [95, 45, 78, 32, 88, 60]

scores.forEach(num1 =>{
    if (num1 >= 90){
        console.log("Excellent")
    }else if(score >= 70){
        console.log("Good")
    }else{
        console.log("Needs Improvement")
    }

}
)

//7

let prices2 = [120, 450, 80, 600, 250]

prices2.forEach(price2 => {
    if (price2 > 300) {
        console.log("Expensive")
    } else {
        console.log("Cheap")
    }
})

//8

let numbers4 = [2, 4, 6, 8, 10]

let newNumbers = numbers4.map(num => {
    return num * 2
})


//9

let numbers5 = [3, 5, 7, 9, 11]

let newNumbers1 = numbers5.map(num => {
    return num * num
})


//10

let names1 = ["nika", "ana", "giorgi", "luka"]

let newNames = names1.map(name => {
    return name.toUpperCase()
})


//11

let prices1 = [100, 200, 300, 400]

let newPrices = prices1.map(price => {
    return price + 100
})



//12

let ages = [12, 15, 18, 20, 25]

let newAges = ages.map(age => {
    return age + 5
})


