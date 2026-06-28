const http = require('http');
console.log("Http-> ",http);
const server = http.createServer((req,res)=>{
    if(req.url==="/"){
         res.end("Hello Bhaiyaa");
    }
   else if(req.url==="/about"){
         res.end("This Is a About page where all information present ");
    }
   else if(req.url==="/home"){
         res.end("This Is a Home page where all information present ");
    }
    else{
        res.end("Error Page Not Founded ")
    }
})

server.listen(4000, ()=>{
    console.log("I am listening at 4000 port number ");
})