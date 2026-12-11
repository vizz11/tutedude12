let n = 122;
let b = 12;
 let i= 1;
 let sumn= (n * (n + 1)) / 2;
console.log("sum of the " + n +" number:", sumn);
//printing table of n the number
console.log("Printing n th number table where nth variable");
for (let i = 1; i <= 7; i++) {

  console.log(`${b} x ${i} = ${b * i}`);
}
//finding prime number using boolean
let num = 53;
let isPrime = true;

if (num <= 1) {
  isPrime = false;
} else {
  for (let k = 2; k <= Math.sqrt(num); k++) {
    if (num % k === 0) {
      isPrime = false;
      break;
    }
  }
}

console.log(isPrime ? `${num} is a prime number` : `${num} is not a prime number`);


//find armstrong number 
let armnum = 478;
  if (armnum < 0) 
   {
      // return false;
      console.log(armnum + "is not armstrong number");
   }
  
  const power = armnum === 0 ? 1 : Math.floor(Math.log10(armnum)) + 1;
  let temp = armnum;
  let sum = 0;

  while (temp > 0) {
    const digit = temp % 10;
    sum += digit ** power;
    temp = Math.floor(temp / 10);
  }

  if (sum === armnum)
  {
   console.log(armnum + " this is armstrong number");

  }
  else{
   console.log(armnum + " itz not armstrong number");
  }

//find factor of the number
let fact = 85;
console.log("Printing factor number");
   for (let i = 1; i <= fact; i++) {
    if (fact % i === 0) {
      console.log(i);
    }
  }
//find sum  of digit in all number 


  let all = 675
  let dsum = 0;
  let pn = Math.abs(all);

  while (pn > 0) {
    dsum += pn % 10;
    pn = Math.floor(pn / 10);
  }

console.log( "sum of 675 number is :" ,dsum);


