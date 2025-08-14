const http = require('http')

const server = http.createServer((req,res)=>{
    if(req.url==='/'){
        res.end("WELCOM TO OUR HOME PAGE")
    }
    else if(req.url==='/about'){
        res.end('WELCOME TO OUR ABOUT SECTION')
    }
    else{
res.end(`<h1>404 Oops!!</h1>
        <p>page not found</p>
        <a href='/'>HOME</a>`)
    }
    
})

server.listen(5000)