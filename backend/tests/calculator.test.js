import { add } from '../src/calculator.js';

test("Addition of two numbers", () => {
    expect(add()).toBe(30);
});