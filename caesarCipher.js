function isLetter(str) {
  return str.length === 1 && str.match(/[a-z]/i);
}

export function caesarCipher(str){
    const originalArr = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't','u', 'v', 'w', 'x', 'y', 'z'];
    const shiftedArr = ['d', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't','u', 'v', 'w', 'x', 'y', 'z', 'a', 'b', 'c'];
    const strArr = str.toLowerCase().split('')
    const newArrForStr = [...strArr];
    console.log(newArrForStr)
    for(let i = 0; i < strArr.length; i++){
        if(isLetter(strArr[i])){
            const targetNum = strArr[i];
            const originalIndex = originalArr.findIndex((elem)=>{
                return targetNum === elem;
            })
            if(str[i] === strArr[i].toUpperCase()){
                newArrForStr[i] = shiftedArr[originalIndex].toUpperCase();
            } else{
                newArrForStr[i] = shiftedArr[originalIndex];
            }
        }
    }
    return newArrForStr.join('');
}