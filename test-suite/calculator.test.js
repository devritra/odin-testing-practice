import { test } from '@jest/globals';
import { expect } from '@jest/globals';
import { calculator } from '../calculator';

test('Adds two digits"',()=>{
    expect(calculator.add(5, 3)).toBe(8);
});
test('Adds two digits"',()=>{
    expect(calculator.add(5, 0)).toBe(5);
});
test('Adds two digits"',()=>{
    expect(calculator.add(0, 0)).toBe(0);
});
test('Adds two digits"',()=>{
    expect(calculator.add(-5, -3)).toBe(-8);
});

// sub
test('Subtracts two digits"',()=>{
    expect(calculator.sub(5, 3)).toBe(2);
});
test('Subtracts two digits"',()=>{
    expect(calculator.sub(5, 0)).toBe(5);
});
test('Subtracts two digits"',()=>{
    expect(calculator.sub(0, 0)).toBe(0);
});
test('Subtracts two digits"',()=>{
    expect(calculator.sub(-5, -3)).toBe(-2);
});

// multiply
test('Multiplys two digits"',()=>{
    expect(calculator.mul(5, 3)).toBe(15);
});
test('Multiplys two digits"',()=>{
    expect(calculator.mul(5, 0)).toBe(0);
});
test('Multiplys two digits"',()=>{
    expect(calculator.mul(0, 0)).toBe(0);
});
test('Multiplys two digits"',()=>{
    expect(calculator.mul(-5, 1)).toBe(-5);
});

// divide
test('Divides two digits"',()=>{
    expect(calculator.div(5, 3)).toBeCloseTo(1.666);
});
test('Divides two digits"',()=>{
    expect(calculator.div(5, 0)).toBe(Infinity);
});
test('Divides two digits"',()=>{
    expect(calculator.div(0, 0)).toBe(NaN);
});
test('Divides two digits"',()=>{
    expect(calculator.div(-5, 1)).toBe(-5);
});