//1

let phone ={
    brand: "Samsung",
    model: "S24",
    battery: 50,
    volume: 30,

    showInfo(){
        console.log(phone.brand, phone.model)
    },

    charge(amount){
        phone.battery += amount
    },

    useBattery(amount){
        phone.battery -= amount
    },

    changeVolume(amount) {
        phone.volume = amount
    }
}

phone.showInfo()
phone.charge(20)
phone.useBattery(10)
phone.changeVolume(70)

console.log(phone)


//2

let account ={
    owner: "Giorgi",
    balance: 1000,
    bankName: "Bank of Georgia",

    showBalance() {
        console.log(account.balance)
    },

    deposit(amount) {
        account.balance += amount
    },

    withdraw(amount) {
        account.balance -= amount
    },

    showOwner() {
        console.log(account.owner)
    }
}

account.showOwner()
account.showBalance()

account.deposit(500)
account.showBalance()

account.withdraw(200)
account.showBalance()

account.deposit(300)
account.withdraw(100)

account.showBalance()

//3

let character = {
    name: "Knight",
    health: 100,
    level: 5,
    experience: 200,

    introduce() {
        console.log(character.name, character.level)
    },

    takeDamage(amount) {
        character.health -= amount
    },

    heal(amount) {
        character.health += amount
    },

    gainExperience(amount) {
        character.experience += amount
    },

    showStats() {
        console.log(character)
    }
}

character.introduce()
character.takeDamage(30)
character.heal(20)
character.gainExperience(100)
character.showStats()

//4

let product = {
    name: "Laptop",
    price: 2000,
    quantity: 10,
    category: "Electronics",

    showProduct() {
        console.log(product)
    },

    increasePrice(amount) {
        product.price += amount
    },

    decreasePrice(amount) {
        product.price -= amount
    },

    addStock(amount) {
        product.quantity += amount
    },

    sell(amount) {
        product.quantity -= amount
    }
}

product.showProduct()
product.increasePrice(500)
product.decreasePrice(200)
product.addStock(5)
product.sell(3)
product.showProduct()


//5


let car = {
    brand: "volkswagen",
    model: "cc",
    color: "silver",
    fuel: 25,
    kilometers: 350000,

    showInfo(){
        console.log(car.brand, car.model, car.color, car.fuel, car.kilometers)
    },

    drive(distance){
        car.kilometers += distance
    },

    refuel(amount){
        car.fuel += amount
    },

    showFuel(){
        console.log(car.fuel)
    },

    paint(newColor){
        car.color = newColor
    }
}

car.showInfo()
car.drive(100)
car.refuel(20)
car.showFuel()
car.paint("jet black")
car.showInfo()