
let click = document.getElementById("inp")

click.addEventListener("keydown", function(event){
       console.log("Key:", event.key)

       if(event.key == "Event"){
              alert("Enter Pressed...")
       }

          if(event.key == " "){
              alert("Space Pressed...")
       }

          if(event.key == "Backspace"){
              alert("Space  Pressed...")
       }
})

// let heading = document.getElementById("head")

// heading.addEventListener("click", function(){
//        heading.style.color = "red"
//         heading.style.backgroundColor = "black"
// })

