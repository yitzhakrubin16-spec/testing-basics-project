import { calculateDiscount, applyTax, calculateCartTotal, validatePrice, formatPrice} from "./store-calc.js";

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

});


describe("calculateCartTotal", () => {

});


describe("validatePrice", () => {

});


describe("formatPrice", () => {

});