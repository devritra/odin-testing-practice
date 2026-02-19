import { test } from '@jest/globals';
import { expect } from '@jest/globals';
import { capitalize } from './capitalize';

test('Capitalizes the first character of "football"',()=>{
    expect(capitalize()).toBe('Football');
})