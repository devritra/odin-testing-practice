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