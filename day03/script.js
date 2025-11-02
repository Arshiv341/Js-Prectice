let sel = document.querySelector("select");
let device = document.querySelector("#device");
sel.addEventListener("change",function(dets){
    console.log(dets.target.value);
    device.textContent=`Device Selected:${dets.target.value}`;
})  