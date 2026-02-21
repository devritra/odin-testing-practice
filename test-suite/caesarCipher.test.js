import { test } from '@jest/globals';
import { expect } from '@jest/globals';
import { caesarCipher } from '../caesarCipher';

test('caesarCipher shift',()=>{
    expect(caesarCipher('xyz', 3)).toBe('abc');
});
test('caesarCipher shift, checks capitalization',()=>{
    expect(caesarCipher('HeLLo', 3)).toBe('KhOOr');
});
test('caesarCipher shift, checks special characters',()=>{
    expect(caesarCipher('Hello, World!', 3)).toBe('Khoor, Zruog!');
});