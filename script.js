class Car {
    #cost;
    constructor(name, model, release, color, length, cost ) {
        this.name = name;
        this.model = model;
        this.release = release;
        this.color = color;
        this.length = length;
        this.#cost = cost ;
    }

    carInfo() {
        console.log(` Машина ${this.name} ${this.model}, ${this.release} года, цвет: ${this.color}, длина: ${this.length}м, стоимость: $${this.#cost}`);
    }

    updateCar() {
        this.#cost += 1000;
        console.log(`Вы улучшили машину ${this.name} ${this.model} теперь его стоимость ${this.#cost}`);
        
    }
}

class Japan extends Car {
    Speed() {
        console.log(`Разгон машины ${this.name} ${this.model} до 100км/ч 5с`);
    }
}

class German extends Car {
    Speed() {
        console.log(`Разгон машины ${this.name} ${this.model} до 100км/ч 3.2с`);
    }
}

class Italy extends Car {
    Speed() {
        console.log(`Разгон машины ${this.name} ${this.model} до 100км/ч 4с`);
    }
}




const japan = new Japan("Toyota", "Supra", 1994, "orange", 4.5, 60000)
console.log(japan);

const german = new German("Porsche", "911 GT3 RS", 2025, "yellow", 4.5, 250000)
console.log(german);

const italy = new Italy("Ferrari", " SF90", 2022, "red", 4.7, 510000)
console.log(italy);

japan.carInfo()
german.carInfo()
italy.carInfo()
japan.Speed()
german.Speed()
italy.Speed()
japan.updateCar()
german.updateCar()
italy.updateCar()
italy.updateCar()
italy.updateCar()



