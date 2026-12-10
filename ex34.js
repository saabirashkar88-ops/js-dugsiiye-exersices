


function addItem(){
    const list = document.querySelector("#list")
    const newItem = document.createElement("li")
    newItem.textContent = "new item "
    list.appendChild(newItem )

}

function removeItem(){
    const list = document.querySelector("#list")
    if(list.lastChild){
         list.removeChild(list.lastChild)
    }else{
        alert("sxb dheesha ciyaarta ka wey dhamaatay ")
    }

}
   