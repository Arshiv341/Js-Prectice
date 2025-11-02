// aproch
 
let h1 = document.querySelector("h1");
window.addEventListener("keydown",function(dets){
    if(dets.key!==" "){
    console.log(dets.key);
    h1.textContent=`${dets.key}`;
    }
    else{
         h1.textContent="SPAC";
    }

})