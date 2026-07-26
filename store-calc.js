export function calculateDiscount(price, percent) {
  if (typeof price !== "number" || typeof percent !== "number"){
    throw new Error("price and discount percent must be numbers");
  }

  if (percent < 0 || percent > 100){
    throw new Error("discount percent must be in the range of 0-100");
  }

  const discount = 1 - percent / 100;

  return price * discount;
}

export function applyTax(price, taxRate){
  if (typeof price !== "number" || typeof taxRate !== "number"){
    throw new Error("price and tax Rate must be numbers");
  }

  return price * (1 + taxRate);
}

export function calculateCartTotal(items){
  if (items.length === 0){
    return 0;
  }

  let total = 0;

  for(const item of items){
    total += item.price * item.quantity;
  }
  
  return total;
}


export function validatePrice(price) {
  if (typeof price !== "number") {
    throw new Error("price must be a number");
  }

  if(price < 0){
    throw new Error("price must not be negative");
  }

  return true;
}

export function formatPrice(amount) {
  if (typeof amount !== "number") {
    throw new Error("amount must be a number");
  }
  return "₪" + amount.toFixed(2);
}