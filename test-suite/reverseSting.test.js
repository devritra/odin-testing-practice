import { test } from '@jest/globals';
import { expect } from '@jest/globals';

test('Reverses the string',()=>{
    expect(reverseString([1,6,4,7,8])).toBe([8,7,4,6,1]);
});
test('Reverses the string',()=>{
    expect(reverseString([])).toBe([]);
});
test('Reverses the string',()=>{
    expect(reverseString([])).toBe([0]);
});