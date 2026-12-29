const products = [
  { id: 1, name: "Laptop", price: 45000, stock: 5 },
  { id: 2, name: "Mouse", price: 500, stock: 10 },
  { id: 3, name: "Keyboard", price: 1500, stock: 8 },
  { id: 4, name: "Monitor", price: 12000, stock: 0 },
  { id: 5, name: "Headphones", price: 2000, stock: 6 }
];

const cart = [];

// TASK 1: Understand the dataset
console.log("\n--- TASK 1 ---");
console.log(products[0].name);
console.log(products.length + " products");

const outOfStock = products.find(p => p.stock === 0);
console.log("Out of stock:", outOfStock.name);


// TASK 2: Display all products
console.log("\n--- TASK 2 ---");
for (const product of products) {
  console.log(`${product.name} - Rs.${product.price}`);
}


// TASK 3: Extract product names
console.log("\n--- TASK 3 ---");
const names = products.map(p => p.name);
console.log(names);


// TASK 4: Find affordable products
console.log("\n--- TASK 4 ---");
const affordable = products.filter(p => p.price <= 2000);

affordable.forEach(p => {
  console.log(`${p.name} - Rs.${p.price}`);
});


// TASK 5: Search by product ID
console.log("\n--- TASK 5 ---");

function findProduct(id) {
  return products.find(p => p.id === id);
}

console.log(findProduct(3));

const missing = findProduct(100);
console.log(missing ? missing : "Product not found");


// TASK 6: Show products in stock
console.log("\n--- TASK 6 ---");

const available = products.filter(p => p.stock > 0);
available.forEach(p => console.log(p.name));


// TASK 7: Destructuring
console.log("\n--- TASK 7 ---");

for (const { name, price } of products) {
  console.log(`${name} - Rs.${price}`);
}

const [first, second] = products;
console.log("First two products:", first.name, second.name);


// CHECKPOINT
console.log("\n--- CHECKPOINT ---");
console.log("Products:", products.length);
console.log("Cart:", cart.length);
console.log("Monitor stock:", findProduct(4).stock);


// TASK 8: Add products to cart
console.log("\n--- TASK 8 ---");

function addToCart(id) {
  const product = findProduct(id);

  if (!product) {
    console.log("Product not found");
    return;
  }

  if (product.stock <= 0) {
    console.log("Out of stock");
    return;
  }

  cart.push({
    id: product.id,
    name: product.name,
    price: product.price
  });

  product.stock--;

  console.log(`${product.name} added to cart.`);
}

addToCart(2);
addToCart(3);
addToCart(4);
addToCart(100);


// TASK 9: Display cart
console.log("\n--- TASK 9 ---");

function displayCart() {
  cart.forEach(({ name, price }, index) => {
    console.log(`${index + 1}. ${name} - Rs.${price}`);
  });
}

displayCart();


// TASK 10: Generate bill
console.log("\n--- TASK 10 ---");

function calculateTotal() {
  let total = 0;

  for (const item of cart) {
    total += item.price;
  }

  return total;
}

function generateBill() {
  const subtotal = calculateTotal();
  const discount = subtotal * 0.10;
  const finalTotal = subtotal - discount;

  console.log(`Subtotal: Rs.${subtotal.toFixed(2)}`);
  console.log(`Discount (10%): Rs.${discount.toFixed(2)}`);
  console.log(`Final total: Rs.${finalTotal.toFixed(2)}`);
}

generateBill();


// TASK 11: push()
console.log("\n--- TASK 11 ---");
let inventory = products.map(p => ({ ...p }));

inventory.push({
  id: 6, name: "Charger", price: 700, stock: 12
});
console.log(inventory.length, "products");
console.log("Last product:", inventory[inventory.length - 1].name);


// TASK 12: pop()
console.log("\n--- TASK 12 ---");
inventory = products.map(p => ({ ...p }));
const removed = inventory.pop();
console.log("Removed:", removed.name);
console.log("Remaining:", inventory.length);


// TASK 13: unshift()
console.log("\n--- TASK 13 ---");
inventory = products.map(p => ({ ...p }));

inventory.unshift({
  id: 6, name: "Charger", price: 700, stock: 12
});
console.log("First product:", inventory[0].name);
console.log("Total products:", inventory.length);


// TASK 14: shift()
console.log("\n--- TASK 14 ---");
inventory = products.map(p => ({ ...p }));
const firstRemoved = inventory.shift();

console.log("Removed:", firstRemoved.name);
console.log("Remaining:", inventory.length);


// TASK 15: slice()
console.log("\n--- TASK 15 ---");
inventory = products.map(p => ({ ...p }));

const firstThree = inventory.slice(0, 3);
console.log(firstThree.map(p => p.name));
console.log("Original length:", inventory.length);


// TASK 16: splice()
console.log("\n--- TASK 16 ---");
inventory = products.map(p => ({ ...p }));

inventory.splice(2, 1);

console.log("Remaining:", inventory.length);
console.log("Products:", inventory.map(p => p.name));


// TASK 17: for...in
console.log("\n--- TASK 17 ---");

const mouse = products.find(p => p.id === 2);

for (const key in mouse) {
  console.log(`${key}: ${mouse[key]}`);
}


// TASK 18: map() - Reduce price by 10%
console.log("\n--- TASK 18 ---");

const discountedProducts = products.map(p => ({
  ...p,
  price: p.price * 0.90
}));

console.log("Original Mouse price:", findProduct(2).price);
console.log(
  "Discounted Mouse price:",
  discountedProducts.find(p => p.id === 2).price
);


// OBJECT MANIPULATION
console.log("\n--- OBJECT MANIPULATION ---");

const newMouse = { ...mouse };

newMouse.category = "Electronics";
console.log(newMouse);

newMouse.price = 550;
console.log(newMouse);

delete newMouse.category;
console.log(newMouse);


console.log("\n--- PROJECT COMPLETED ---");
