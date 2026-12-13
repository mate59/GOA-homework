//1

let user ={
  name: "Goga",
  surname: "Chalauri",
  age: 21,
  city: "Tbilisi",
  username: "goga123",
  email: "goga@gmail.com",
  isActive: true
}

console.log(user.name)
console.log(user.surname)
console.log(user.age)
console.log(user.city)
console.log(user.username)
console.log(user.email)
console.log(user.isActive)

console.log(user["age"])
console.log(user["city"])

//2


let school ={
  name: "Public School",
  address: "Tbilisi",
  "school name": "Green School",
  "school address": "Vake, Tbilisi",
  students: 500,
  "students count": 500,
  "is private": true,
  "contact number": "599123456"
}

console.log(school.name)
console.log(school.address)

console.log(school["school name"])
console.log(school["school address"])

console.log(school.students)

console.log(school["students count"])
console.log(school["is private"])
console.log(school["contact number"])

//3

let computer ={
  brand: "Asus",
  model: "ROG Strix",
  "processor name": "Intel Core i7",
  "RAM capacity": "16GB",
  "storage size": "1TB",
  price: 3500,
  "is gaming": true,
  "screen size": "15.6 inch",
  color: "Black"
}

console.log(computer.brand)
console.log(computer.model)

console.log(computer["processor name"])
console.log(computer["RAM capacity"])
console.log(computer["storage size"])

console.log(computer.price)

console.log(computer["is gaming"])
console.log(computer["screen size"])

console.log(computer.color)


//4


let profile ={
  name: "Goga",
  surname: "Chalauri",
  age: 21,
  city: "Tbilisi",
  friends: 250,
  followers: 1500,
  "profile name": "Goga123",
  "profile picture": "profile.jpg",
  "account type": "Personal",
  "is verified": true,
  "last active": "Today",
  "total posts": 120,
  "email address": "goga@gmail.com"
}

console.log(profile.name)
console.log(profile.surname)
console.log(profile.age)
console.log(profile.city)
console.log(profile.friends)
console.log(profile.followers)

console.log(profile["profile name"])
console.log(profile["profile picture"])
console.log(profile["account type"])
console.log(profile["is verified"])
console.log(profile["last active"])
console.log(profile["total posts"])
console.log(profile["email address"])


let product ={
  id: 1,
  name: "Phone",
  category: "Electronics",
  price: 1500,
  color: "Black",
  "product name": "iPhone 15",
  "product category": "Smartphone",
  "old price": 1800,
  "new price": 1500,
  "discount percent": 17,
  "in stock": true,
  "product code": "IP15-001"
}

console.log(product.id)
console.log(product.name)
console.log(product.category)
console.log(product.price)
console.log(product.color)

console.log(product["product name"])
console.log(product["product category"])
console.log(product["old price"])
console.log(product["new price"])
console.log(product["discount percent"])
console.log(product["in stock"])
console.log(product["product code"])
console.log(product["old price"])
console.log(product["new price"])


let car ={
  brand: "BMW",
  model: "M5",
  year: 2022,
  price: 85000,
  color: "Black",
  mileage: 15000,
  doors: 4,
  "engine capacity": 4.4,
  "fuel type": "Petrol",
  "gearbox type": "Automatic",
  "is automatic": true,
  "maximum speed": 250,
  "number of seats": 5,
  "body type": "Sedan",
  "is electric": false,
  "country of origin": "Germany"
}

console.log(car.brand)
console.log(car.model)
console.log(car.year)

console.log(car["engine capacity"])
console.log(car["fuel type"])

console.log(car.price)

console.log(car["is automatic"])

console.log(car.color)
console.log(car.mileage)
console.log(car.doors)

console.log(car["gearbox type"])
console.log(car["maximum speed"])
console.log(car["number of seats"])
console.log(car["body type"])
console.log(car["is electric"])
console.log(car["country of origin"])

