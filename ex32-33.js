// // dom as a get element 

// let dev = document.getElementById('dev')
// console.log (dev)
// let info = document.getElementsByClassName('info ')[1];
// console.log(info)
// let buttons = document.getElementsByTagName("button") [0];
// console.log(buttons)

// by quary 

const dev = document.querySelector('#dev');
console.log(dev)

const info = document.querySelector(".info ");
console.log (info )

const buttons = document.querySelectorAll("button" )
console.log(buttons )

function save(){

    dev.textContent=`waala save gareeyay xogtaada `

}

function Cancel(){
    info.innerHTML= `dalabkada waala cancelay <strong> is daji macmiil </strong>`
}