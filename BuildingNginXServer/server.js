const http = require('http'); 
const fs = require('fs'); 
const path = require('path'); 

const port = 3002 ; 

const server = http.createServer((req , res)=>{
    const filePath = path.join(__dirname ,  req.url === '/' ? "index.html" : req.url) ; 

    const extname = String(path.extname(filePath)).toLowerCase() ; 

    const mimeTypes = { // types of files it supports 
        '.html' : 'text/html',
        '.css' : 'text/css' , 
        '.js' : 'text/javascript'
    }

    
    const contentType = mimeTypes[extname] || 'application/octet-stream'
    fs.readFile(filePath , (err ,content)=>{
        if(err) {
            if(err.code === "ENOENT"){
                res.writeHead(404 , {"content-type" : "text/html"}) ;
                res.end("404 page not found bro"); 
            }
        }else{
            res.writeHead(200 , {"Content-Type" : contentType}); 
            res.end(content , "utf-8"); 
        }

    })


}) ; 

server.listen(port , ()=>{
    console.log(`Server is Listening on port ${port}`) ; 
})