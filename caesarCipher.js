export function caesarCipher(str){
    const originalArr = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't','u', 'v', 'w', 'x', 'y', 'z'];
    const shiftedArr = ['d', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't','u', 'v', 'w', 'x', 'y', 'z', 'a', 'b', 'c'];
    const newArrForStr = [];
    for(let i = 0; i < str.length; i++){
        const targetNum = str.charAt(i);
        const originalIndex = originalArr.findIndex((elem)=>{
            return targetNum === elem;
        })
        newArrForStr.push(shiftedArr[originalIndex]);
    }
    return newArrForStr.join('');
}