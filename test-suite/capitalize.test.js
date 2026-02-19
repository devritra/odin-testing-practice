import { test } from '@jest/globals';
import { expect } from '@jest/globals';
import { capitalize } from '../capitalize';

// capitalize tests
test('Capitalizes the first character of "football"',()=>{
    expect(capitalize('football')).toBe('Football');
});
test('Capitalizes the first character of "football"',()=>{
    expect(capitalize('ball')).toBe('Ball');
});
// reverseString tests
test('Reverses the string',()=>{
    expect(reverseString([1,6,4,7,8])).toBe([8,7,4,6,1]);
});
test('Reverses the string',()=>{
    expect(reverseString([])).toBe([]);
});
test('Reverses the string',()=>{
    expect(reverseString([])).toBe([0]);
});
