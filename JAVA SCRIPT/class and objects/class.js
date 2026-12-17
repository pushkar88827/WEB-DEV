class Car {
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



let fortuner = new Car();
fortuner.setBrand("toyota");
let inova = new Car();