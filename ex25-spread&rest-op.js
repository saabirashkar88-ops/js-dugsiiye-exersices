// spraed and rest oprator

const num = [1,2,3,4];
const allnums = [...num, 5,6,7,8];

console.log(allnums);

// rest oprator 
function maltiply(...numbers){
    return numbers.reduce((total , numbers ) => total*numbers,1)

}

console.log(maltiply(34,5,6))
