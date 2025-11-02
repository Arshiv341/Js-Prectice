let text = document.querySelector("input");
text.addEventListener("input", function(dets){
    if(dets.data!==null){
        console.log(dets.data);
    }
});