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

});


describe("validatePrice", () => {

});


describe("formatPrice", () => {

});