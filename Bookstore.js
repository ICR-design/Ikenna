//Customer Details
let customerName = "Raph";
let customerAge = 40;

//Book Details
let BookTitle = "Backend Development";
let BookPrice = 5000;
let Quantity = 2;

//Student Status
let isStudent = false;

let TotalPrice = BookPrice * Quantity;

//check if the customer is an adult. by that, we are going to use >= to check
let isAdult = customerAge >= 18;
//check if the customer buying more than 3 book
let buyingManyBooks = Quantity > 3;
//check if the price of the book is exactly 5000. by this, we are going to use === to check
let isBookfiveThousand = BookPrice === 5000;

const customerOrder = {
    customerName: "customerName", 
    BookTitle: "BookTitle", 
    Quantity: "Quantity", 
    TotalPrice: "TotalPrice"
};

console.log("Customer Name:", customerName);
console.log("Book Title:", BookTitle);
console.log("Total Price:", TotalPrice);
console.log("Is Customer an Adult?", isAdult);
console.log("Is the Customer buying more than 3 books?", buyingManyBooks);
console.log("Is the Book Price 5000?", isBookfiveThousand);
