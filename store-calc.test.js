import {
  calculateDiscount,
  applyTax,
  calculateCartTotal,
  validatePrice,
  formatPrice
} from "./store-calc.js";

import { describe, it } from "node:test";
import assert from "node:assert/strict";

describe("calculateDiscount", () => {
  it("test price 100, discount 20%. expected price: 80.", () => {
    assert.equal(calculateDiscount(100, 20), 80);
  });

  it("test price 100, discount 0%. expected price: 100.", () => {
    assert.equal(calculateDiscount(100, 0), 100);
  });

  it("error message in case of str as price", () => {
    assert.throws(() => calculateDiscount("100", 20), {
      message: "price and discount percent must be numbers"
    });
  });

  it("error message in case of discount percentage bigger than 100", () => {
    assert.throws(() => calculateDiscount(100, 200), {
      message: "discount percent must be in the range of 0-100"
    });
  });
});


describe("applyTax", () => {
  it("test price 100, tax rate 17%. expected price: 117.", () => {
    assert.equal(applyTax(100, 0.17), 117);
  });

  it("test price 0, tax rate 17%. expected price: 0.", () => {
    assert.equal(applyTax(0, 0.17), 0);
  });

  it("error message in case of str as price", () => {
    assert.throws(() => applyTax("100", 0.17), {
      message: "price and tax Rate must be numbers"
    });
  });

});


describe("calculateCartTotal", () => {
  it("test cart with 1 product: [{ price : 5, quantity : 2 }]. expected total: 10.", () => {
    assert.equal(calculateCartTotal([{ price: 5, quantity: 2 }]), 10);
  });

  it("calculates total for multiple products", () => {
    assert.equal(calculateCartTotal([{ price: 0, quantity: 5 }, { price: 5, quantity: 2 }, { price: 10, quantity: 1 }]), 20);
  });

  it("test empty cart. expected total: 0.", () => {
    assert.equal(calculateCartTotal([]), 0);
  });

});


describe("validatePrice", () => {
   it("error message in case of str as price", () => {
    assert.throws(() => validatePrice("100"), {
      message: "price must be a number"
    });
  });

  it("error message in case of negative price", () => {
    assert.throws(() => validatePrice(-100), {
      message: "price must not be negative"
    });
  });

  it("does not throw for price 0", () => {
    assert.doesNotThrow(() => validatePrice(0));
  });

  it("does not throw for positive price", () => {
    assert.doesNotThrow(() => validatePrice(5));
  });
});


describe("formatPrice", () => {
  it("error message in case of str as amount", () => {
    assert.throws(() => formatPrice("100"), {
      message: "amount must be a number"
    });
  });

  it("format 100. expected output: ₪100.00", () => {
    assert.equal(formatPrice(100), "₪100.00");
  });

  it("format 49.9. expected output: ₪49.90", () => {
    assert.equal(formatPrice(49.9), "₪49.90");
  });
});