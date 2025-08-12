let boxes = document.querySelectorAll(".box")
let rebtn = document.getElementById("reset-btn")


boxes.forEach(function(box){
    box.addEventListener("click", function(){
        alert("box was clicked")
    })
})

rebtn.addEventListener("click", ()=>{
    alert("hi")
})

