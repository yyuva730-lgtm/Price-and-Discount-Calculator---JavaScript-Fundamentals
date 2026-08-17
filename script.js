// Product variables
let ProductName = "Keyboard";
let basePrice = 950;
let discountPercent = 10;
let taxRate = 18;
let stockStatus = "in_stock";

// Calculate Discounted Price
function calculateDiscountedPrice(price, discount) {
    return price - (price * discount / 100);
}

// Calculate Tax
function calculateTax(price, taxrate) {
    return price * taxrate / 100;
}

// Calculate Final Price
function CalculateFinalPrice(price, discount, taxrate) {
    let discountedprice = calculateDiscountedPrice(price, discount);
    let tax = calculateTax(discountedprice, taxrate);

    return discountedprice + tax;
}

// Free Shipping Check
function isFreeShipping(finalprice) {
    if (finalprice >= 500) {
        return "Free Shipping";
    } else {
        return "Shipping: Rs.49";
    }
}

// Stock Message
function getStockMessage(status) {
    switch (status) {
        case "in_stock":
            return "In Stock";

        case "limited":
            return "Limited Stock";

        case "out_of_stock":
            return "Out of Stock";

        default:
            return "Invalid Status";
    }
}

// Function Calls
let discountedprice = calculateDiscountedPrice(basePrice, discountPercent);
let taxAmount = calculateTax(discountedprice, taxRate);
let finalPrice = CalculateFinalPrice(
    basePrice,
    discountPercent,
    taxRate
);

let shipping = isFreeShipping(finalPrice);
let stockMessage = getStockMessage(stockStatus);

// Console Output
console.log("Product Name:", ProductName);
console.log("Base Price: Rs.", basePrice);
console.log("Discounted Price: Rs.", discountedprice);
console.log("Tax Amount: Rs.", taxAmount);
console.log("Final Price: Rs.", finalPrice);
console.log("Shipping:", shipping);
console.log("Stock Status:", stockMessage);