let user = {
    firstName: "Goga",
    lastName: "Chalauri",
    age: 20,
    city: "Tbilisi",
    email: "goga@gmail.com",
    balance: 1500,
    isVerified: false,

    "my name": "Goga Chalauri",
    "favorite game": "Minecraft",
    "home address": "Tbilisi, Georgia",
    "phone number": "555123456"
}

//1
console.log(user.firstName)
console.log(user.lastName)

//2
console.log(user["my name"])
console.log(user["favorite game"])

//3
user.city = "Batumi"

//4
user["home address"] = "Batumi, Georgia"

//5
user.balance = 2500

//6
user["phone number"] = "599987654"

//7
user.country = "Georgia"

//8
user["favorite movie"] = "Interstellar"

//9
user["account type"] = "Premium"

//10
user.isVerified = true

//11
delete user.age

//12
delete user["favorite game"]

//13
delete user["phone number"]

//14
user["my name"] = "Goga C."

//15
console.log(user)



//davaleb 2

let student = {
    name: "mate",
    age: 15,
    grade: "dropped out",
    points: 4,

    introduce(){
        return "name - " + student.name + "age - " + student.age
    } ,
    
    showGrade(){
        return "class - " + grade
    }
}


console.log(introduce())
console.log(showGrade())