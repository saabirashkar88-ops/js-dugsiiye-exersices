// http get data base 

async function getData(){
     
     try {
        console.log(" start fetch user data ")

        const response= await fetch('https://jsonplaceholder.typicode.com/users')

        if(!response.ok){
            throw new error("fathing data failed status:", response.status)
        }

        // hadii ay ok tahay shaqada sii wad 

        const data= response.json;
        console.log(data)
        
     } catch (error) {
        console.log(error);
     }

}
getData()