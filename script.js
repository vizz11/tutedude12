

const fst = [
  { id: 1, name: "Dying Color", Price: 120, Image: "./asset/image1.jpeg" },
  { id: 2, name: "Dry clean", Price: 40,Image:"./asset/image2.jpeg" },
  { id: 3, name: "Ironing", Price: 80 ,Image:"./asset/image3.jpg"  },
  { id: 4, name: "Wash and fold", Price: 120 ,Image:"./asset/image4.jpeg" },
  { id: 5, name: "Washing", Price: 120 ,Image:"./asset/image5.jpeg" }
];
const lab2 = document.getElementById('two');
const snam = document.getElementById('nam');
const sprc = document.getElementById('prc');
const total = document.getElementById('tot');
  const submitBtn = document.getElementById('ers');
  const skeep = document.getElementById('skp');
const tips = document.getElementById('ertip');
let scd = [];
function preview()
{
  if (scd.length >=1) {
    submitBtn.disabled = false;
     document.getElementById("errorlogy").innerHTML = "";

  }
  else
  {

    document.getElementById("errorlogy").innerHTML = "No Service Added.";
    submitBtn.disabled = true;
  }

}
preview()

    fst.forEach(item => {
 
  const row = document.createElement('div');
  row.className = 'item-row';

  const nameSpan = document.createElement('span');
  nameSpan.textContent = item.name;

  const priceSpan = document.createElement('span');
  priceSpan.textContent = item.Price;

  const btn = document.createElement('button');
  btn.textContent = 'Add'; 
   btn.className = 'toggle-btn';
  btn.addEventListener('click', () => toggleItem(item, btn));

  row.append(nameSpan, priceSpan, btn);
  lab2.appendChild(row);
});
function toggleItem(value, buttonElement) {
      if (scd.includes(value)) {
         
        scd = scd.filter(item => item !== value);
        buttonElement.classList.remove('active');
        buttonElement.textContent ='Add';
        total.textContent = scd.reduce((sum, first) => sum + first.Price, 0);
  preview()
      } else {
        
        scd.push(value);
        buttonElement.classList.add('active');
      buttonElement.textContent ='remove ';
      total.textContent = scd.reduce((sum, first) => sum + first.Price, 0);
      preview()
      }

     output.innerHTML = scd
  .map((value,index )=> `<li class='outpick'><span>${index+1}</span><span>${value.name}</span><span>${value.Price}</span></li>`)
  .join(' ');
    }


// function swaparry()
// {   

// if(fst.length >0)
//   {

//   const swap = fst.shift();
//  scd.push(swap);
//  submitBtn.disabled = false;
// total.textContent = scd.reduce((sum, first) => sum + first.Price, 0);
//  two.innerHTML = scd
//   .map((data, index) => `<div class='hor'><span>${index + 1} </span><span class='spc'>${data.name}</span><span class='spc'>${data.Price }</span></div>`)
//   .join('');
//  // lab2.textContent = scd.name,scd.Price;
//   preview();
//  }
//  else
//  {
//   nam.textContent = 'You';
//  prc.textContent = 'Added all service';

//      intly.alt= 'no service';

//  }
// }

// function skipcinaku(){
// if(fst.length >1)
//   {

// const skipbid = fst.shift();
// fst.push(skipbid);
// preview();
// // intly.src = fst[0].Image;
// // intly.alt = fst[0].name
// //  nam.textContent = fst[0].name;
// //  prc.textContent = fst[0].Price;

// }
// else
// {
//   lab1.textContent = "No Service to Skip"
// }
// }
function errs ()

{
if (myform.checkValidity()) {
  alert('Thank You for Booking with us');
} 
else {
  ertip.innerHTML = 'Please fill all the contact details'
  ertip.style.color ="red";
}
}


 const container = document.getElementById("fbox");
const imgsv = document.getElementById('imgid');


// function revswap()
// {   
//  if(scd.length !==0)
//  {
    
//  const chapa = scd.pop();
//   fst.push(chapa);
//  one.innerHTML = fst
//   .map(data => `<li for="user-${data.id}">${data.name}${data.Price}</li>`)
//   .join('');
//  two.innerHTML = scd
//   .map(data => `<li for="user-${data.id}">${data.name}${data.Price}</li>`)
//   .join('');
//  const lastAlt = fst[fst.length - 1];
//  lab1.textContent = lastAlt.name,lastAlt.Price;

//  }
//  else
//  { 
//    lab2.textContent ='no data in array'
//  }
// }


  // container.innerHTML = ` 
  //     <img src ='${fst[0].Image}' width='100px' height='120px' alt="${fst[0].name}" />
  //     <span>${fst.name}</span>
  //     <span>${fst.Price}</span>
  // `;
 // const total = cart.reduce((sum, product) => sum + product.Price, 0);
