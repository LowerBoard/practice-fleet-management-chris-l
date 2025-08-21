/*Define a Beverage class with properties name, ounces, container, and isCold.
isCold should always be false at instantiation of an object.
container should be optional and default to "bottle".
Add a describe() method that prints a statement using the values stored in the object's other properties. The statement should read differently depending on whether the beverage is cold or not.
Add a refrigerate() method outside the constructor that changes the value of isCold and prints a notification.
Instantiate at least 3 different kinds of beverages with unique properties.
Use the describe() method to print descriptions of each beverage.
Use the refrigerate() method on one of the beverages, then call describe()  again.*/

class Beverage {
    constructor(name, ounces, container = "bottle") {
    this.name = name;
    this.ounces = ounces;
    this.container = container;
    this.isCold = false;
    }
    describe() {
        if (this.isCold) {
            console.log(`This ${this.ounces}oz, ${this.name} in a ${this.container} is cold.`);
        } else {
            console.log(`This ${this.ounces}oz, ${this.name} in a ${this.container} is not cold.`);
        }
    }
    refrigerator() {
        this.isCold = true;
        console.log(`This ${this.name} is cold now!`);
    }
};



let cola = new Beverage("Cola", 12);
cola.describe();
cola.refrigerator();
cola.describe();


let juice = new Beverage("Juice", 8, "box");
juice.describe();

let milk = new Beverage("Milk", 32, "carton")
milk.describe();
