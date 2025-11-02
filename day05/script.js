let inp = document.querySelector("#inp");
let input = document.querySelector("input")
inp.addEventListener("click",function(){
   input.click(); 
})
input.addEventListener("change",function(dets){
    if(dets.target.files[0]){
    inp.textContent=dets.target.files[0].name;
    }
})