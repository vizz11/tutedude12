let arry = [93,82,3,72,27,8,5];


//count odd number


	function findOdd(arr) {
  let count = 0;

  for (const num of arr) {
    if (num % 2 !== 0) {
      count++;

    }
  }

  return count + " odd Number in the array" ;
}
console.log(findOdd(arry));


//find a sum of the array

function findSum(mysum)
{
  let sum = 0;
  for(const add of mysum)
  {
    sum += add; 
  }
  return sum;
  }
console.log( "sum of given array " + arry, "= ", findSum(arry),);

//find max number
const max = arry.sort((a ,b) => b-a);

 console.log("maximum number of the array is "+ max.shift());
