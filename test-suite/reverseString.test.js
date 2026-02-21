import { test } from '@jest/globals';
import { expect } from '@jest/globals';
import { reverseString } from '../reverseString';

test('Reverses the string',()=>{
    expect(reverseString('football')).toEqual('llabtoof');
});
test('Reverses the string',()=>{
    expect(reverseString('')).toEqual('');
});