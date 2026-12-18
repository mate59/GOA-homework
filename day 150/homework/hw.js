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

//6

let student = {
    name: "Goga",
    age: 16,
    address: {
        city: "Tbilisi",
        street: "Rustaveli",
        number: 15
    },
    grades: {
        math: 95,
        english: 88,
        history: 76
    },

    livesIn(){
        console.log(student.address.city)
    },

    mathPoints(){
        console.log(student.grades.math)
    },

    livesInNew(newPlace){
        student.address.city = newPlace
    },

    englisPoints(newPoints){
        student.grades.english = newPoints
    },

    newGrade(){
        student.grades = "physics"
    },

    deleted(){
        delete student.address.street
    },

    addCountry() {
        student.address.country = "Georgia"
    }
}


//7


let computer = {
    brand: "Asus",
    model: "ROG",
    specifications: {
        processor: "Intel i7",
        ram: 16,
        storage: 512
    },
    accessories: {
        keyboard: "RGB",
        mouse: "Logitech",
        headphones: "Sony"
    },

    processorName() {
        console.log(computer.specifications.processor)
    },

    mouseName() {
        console.log(computer.accessories.mouse)
    },

    newProcessor(newName) {
        computer.specifications.processor = newName
    },

    newRam(newRam) {
        computer.specifications.ram = newRam
    },

    newGpu() {
        computer.specifications.gpu = "RTX 4060"
    },

    deleted() {
        delete computer.accessories.headphones
    },

    addMonitor() {
        computer.accessories.monitor = "Samsung"
    }
}


//8


let store = {
    name: "Tech Store",
    location: {
        city: "Batumi",
        country: "Georgia"
    },
    product: {
        name: "Laptop",
        price: 1500,
        details: {
            color: "Black",
            weight: 2,
            warranty: 2
        }
    },

    storeCity() {
        console.log(store.location.city)
    },

    productPrice() {
        console.log(store.product.price)
    },

    productColor() {
        console.log(store.product.details.color)
    },

    newProduct(newName) {
        store.product.name = newName
    },

    newWarranty(newTime) {
        store.product.details.warranty = newTime
    },

    addBrand() {
        store.product.details.brand = "Asus"
    },

    deleted() {
        delete store.location.country
    },

    addStreet() {
        store.location.street = "Rustaveli"
    }
}

//9

let car1 = {
    brand: "BMW",
    model: "M5",
    engine: {
        type: "V8",
        horsepower: 600,
        volume: 4.4
    },
    owner: {
        name: "Nika",
        age: 25,
        address: {
            city: "Tbilisi",
            street: "Chavchavadze"
        }
    },

    engineType() {
        console.log(car1.engine.type)
    },

    ownerName() {
        console.log(car1.owner.name)
    },

    ownerCity() {
        console.log(car1.owner.address.city)
    },

    newHorsepower(newPower) {
        car1.engine.horsepower = newPower
    },

    newAge(newAge) {
        car1.owner.age = newAge
    },

    newFuelType() {
        car1.engine.fuelType = "Petrol"
    },

    deleted() {
        delete car1.owner.address.street
    },

    addCountry() {
        car1.owner.address.country = "Georgia"
    }
}

//10


let game = {
    title: "Adventure Game",
    player: {
        name: "Alex",
        stats: {
            health: 100,
            level: 5,
            experience: 250
        },
        inventory: {
            weapon: "Sword",
            armor: "Shield",
            coins: 500
        }
    },
    settings: {
        sound: true,
        difficulty: "Hard"
    },

    playerName() {
        console.log(game.player.name)
    },

    playerHealth() {
        console.log(game.player.stats.health)
    },

    playerWeapon() {
        console.log(game.player.inventory.weapon)
    },

    gameDifficulty() {
        console.log(game.settings.difficulty)
    },

    newName(newName) {
        game.player.name = newName
    },

    newExperience(newExperience) {
        game.player.stats.experience = newExperience
    },

    newWeapon(newWeapon) {
        game.player.inventory.weapon = newWeapon
    },

    addPotion() {
        game.player.inventory.potion = "Health Potion"
    },

    deleted() {
        delete game.settings.sound
    },

    addEnergy() {
        game.player.stats.energy = 100
    },

    addLanguage() {
        game.settings.language = "English"
    },

    newCoins(newCoins) {
        game.player.inventory.coins = newCoins
    }
}

















