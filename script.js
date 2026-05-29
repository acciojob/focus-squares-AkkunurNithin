//your JS code here. If required.

        const boxes = document.querySelectorAll(".box");

        for(let box of boxes){
            box.addEventListener ("mouseover", function (){
            for(let i=0; i<boxes.length; i++){
                if(boxes[i].id !== event.target.id){
                    boxes[i].style.backgroundColor = "#6F4E37";
                }  
            }
        });

          box.addEventListener ("mouseleave", function (){
              for(let i=0; i<boxes.length; i++){
                boxes[i].style.backgroundColor = "#E6E6FA"; 
            }
        });
        }