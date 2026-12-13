//1


let products = [
  "Laptop",
  "Phone",
  "Tablet",
  "Headphones",
  "Keyboard",
  "Mouse",
  "Monitor",
  "Camera"
]

let found = products.find(item => item.length > 6)

let somee = products.some(item1 => item1[0] === "H")

let everyItem = products.every(item2 => item2.length >= 5)


//2

let scores = [
  45, 82, 67, 95, 38,
  100, 73, 55, 88, 29,
  91, 64, 77
]

scores.forEach(item3 => {
  console.log(item3)
})

let second = scores.map(item4 => item4 + 5)

let third = scores.filter(item5 => item5 > 70)

let fourth = scores.findIndex(item6 => item6 < 50)

let fifth = scores.find(item7 => item7 > 90)

let sixth = scores.some(item8 => item8 === 100)

let seventh = scores.every(item9 => item9 > 20)