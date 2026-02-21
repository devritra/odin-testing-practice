import { test } from '@jest/globals';
import { expect } from '@jest/globals';
import { analyzeArray } from '../analyzeArray';

test('Run analyzeArray',()=>{
    expect(analyzeArray([1,8,3,4,2,6]))
    .toEqual({
        average: 4,
        min: 1,
        max: 8,
        length: 6
    })
});
