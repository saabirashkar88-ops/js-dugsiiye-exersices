function changeImage(){
    const image= document.querySelector("#img");

    const url= prompt("please enter image url ");

    const padding = prompt ('please enter image  padding ')

    const radius = prompt ('please enter the border radius in px');

    const backgroundColor= prompt('please enter background color ')


    img.setAttribute("src", url );

    image.style.padding= padding + 'px'

    image.style.borderRadius = radius + 'px'
    
    image.style.backgroundColor= backgroundColor 


}