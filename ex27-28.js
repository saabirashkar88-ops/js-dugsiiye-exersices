// promise

function fetchuserdata(){
    return new Promise((resolve,reject ) =>{
        setTimeout(() => {
            const sucess = false;

            if(sucess){
                resolve("data fuched sucessfully ")
            }else{
                reject('failed to fuch data ')
            }
            
        }, 1000);

    })
}
// fetchuserdata()
//     .then((data)=> console.log('sucess ' ,data))
//     .catch((err)=> console.log((err)))


// async and await  

async function displayuserdata () {

    try {
        const user = await fetchuserdata();
        console.log(user)
        
    } catch (error) {
        console.log(error)
    }
    
}
displayuserdata ()