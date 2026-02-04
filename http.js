
let data=await fetch("https://api.open-meteo.com/v1/forecast?latitude=13.03&longitude=80.14&current_weather=true",{method : 'GET'});
let result = await data.json();
console.log(result);

let exmp= {
   "name": "Apple MacBook Pro 16",
   "data": {
      "year": 2019,
      "price": 1849.99,
      "CPU model": "Intel Core i9",
      "Hard disk size": "1 TB"
   }
}
async function Restapi(){
let api = await fetch("https://api.restful-api.dev/objects",{
    method : 'POST',
    headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
    
    },
    body : JSON.stringify(exmp)
});
 let res = await api.json();
 console.log(res);
        
}Restapi();