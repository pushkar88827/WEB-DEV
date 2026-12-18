class Car {
  constructor(brand , milage){
    console.log("Creting new objects");
    this.brand = brand;
    this.milage = milage;
  }
  start() {
    console.log("Start");
  }

  stop() {
    console.log("Stop");
  }

  setBrand(brand){
    this.BrandName = brand;
  }
}

const myCar = new Car();



let fortuner = new Car("fortuner"); // constructor
console.log(fortuner);
// fortuner.setBrand("toyota");
let inova = new Car();