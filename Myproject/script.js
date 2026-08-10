// 1. Find the button on the screen by its ID
const orderButton = document.getElementById('orderBtn');

// 2. Tell it what to do when someone clicks it!
orderButton.addEventListener('click', function() {
    alert("Thank you for ordering from Red Hearth Bakery! 🍞");
    console.log("The user clicked the Order Online button!");
});
// 1. The Parent Blueprint Class
class BakedGood {
    constructor(name, price, stock) {
        this.name = name;
        this.price = price;
        this.stock = stock;
    }

    // A method (function inside a class) to check availability
    checkStock() {
        return this.stock > 0 ? `${this.name} is available!` : `Sorry, out of stock!`;
    }
}

// 2. Creating real objects (Instances) from the blueprint
const chocolateCake = new BakedGood("Red Hearth Velvet Cake", 450, 5);
const sourdoughBread = new BakedGood("Sourdough Loaf", 180, 0);

// 3. Testing your OOP logic in action
console.log(chocolateCake.checkStock()); // Output: Red Hearth Velvet Cake is available!
console.log(sourdoughBread.checkStock());  // Output: Sorry, out of stock!