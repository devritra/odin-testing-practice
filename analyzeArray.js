export function analyzeArray(arr){
    const sumOfArrayElements = arr.reduce((sum, elem)=>{
        return sum + elem;
    },0)
    const average = sumOfArrayElements / arr.length;
    const length = arr.length;
    const max = (()=>{
        let max = 0;
        for(let i = 0; i < arr.length; i++){
            if(arr[i] > max)
                max = arr[i];
        }
        return max;
    })();
    const min = (()=>{
        let min = Infinity;
        for(let i = 0; i < arr.length; i++){
            if(arr[i] < min)
                min = arr[i];
        }
        return min;
    })();
    return {average,length,max,min};
}