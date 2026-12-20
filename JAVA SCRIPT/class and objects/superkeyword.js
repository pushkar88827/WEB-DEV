class Parent {
    greet() {
        console.log("Hello from Parent");
    }
}

class Child extends Parent {
    greet() {
        super.greet();
        console.log("Hello from Child");
    }
}

const child = new Child();
child.greet();