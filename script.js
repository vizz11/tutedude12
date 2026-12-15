//add color to boxes
const allboxes = ['box1', 'box2', 'box3', 'box4'];


allboxes.forEach(id => {
    const box = document.getElementById(id);
    
    if (box) {
        box.onclick = function() {
          
            const colorName = this.innerText.trim();
         

           this.style.backgroundColor=colorName;
            // if(colorName)
            // {
            // 	id.classList.add(colorName);
            // }	
          
        };
    }
});


const txt = document.getElementById("inj");
	const lab = document.getElementById("heading");


  pasval.addEventListener("click", function() {
 
      lab.innerHTML ="Hello " + txt.value;
      
    });

