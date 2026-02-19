import { test } from '@jest/globals';
import { expect } from '@jest/globals';

test('Adds two digits"',()=>{
    expect(add(5, 3)).toBe(8);
});
test('Adds two digits"',()=>{
    expect(add(5, 0)).toBe(5);
});
test('Adds two digits"',()=>{
    expect(add(0, 0)).toBe(0);
});
test('Adds two digits"',()=>{
    expect(add(-5, -3)).toBe(-8);
});