import test from '@jest/globals';
import expect from '@jest/globals';

test('Capitalizes the first character of "football"',()=>{
    expect(capitalize('football').toBe('Football'));
})