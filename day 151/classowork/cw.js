let store = {
    name: "Tech Store",
    city: "Tbilisi",
    owner: "Goga",
    isOpen: true,
    productsCount: 6,
    iPhone: 2500,
    Samsung: 1800,
    Headphones: 300,
    Laptop: 4000,
    Mouse: 100,
    Keyboard: 250
}

let sum = 0
let count = 0

for(let i in store){
    console.log(i, store)

    typeof store[i] === "number" ? console.log(i, store[i]) : null

    typeof store[i] === "string" ? console.log(i, store[i]) : null

    typeof store[i] === "number" ? sum += store[i] : null

    typeof store[i] === "number" ? count++ : null
}

console.log(count)