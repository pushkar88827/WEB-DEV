class Car {
  constructor(brand){
    console.log("Creting new objects");
    this.brand = brand;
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
// fortuner.setBrand("toyota");
let inova = new Car();