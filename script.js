
    function calCompound()
    {
      const P = 5000; // Principal amount
const r = 0.07;  // Annual interest rate (7% as decimal)
const n = 12;    // Compounded monthly (12 times a year)
const t = 5;     // Time in years

// Formula: A = P(1 + (r/n))^(nt)
const A = P * (1 + (r / n)) ** (n * t);
const CI = A - P;
console.log("The compount interest of after 5 years:", CI);
console.log("TotalAmount is:",A);
    }