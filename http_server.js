const http=require('http');
const PORT=4005;
const server=http.createServer((rev,res)=>{
    console.log(`Request Received: ${req.method}${req.url}`);
    res.statusCode=200;
    res.setHeader('Content-type','text/plain');
    res.setHeader('X-Powered-By','Node.js');
    res.end('Hello World');
});
server.listen(PORT,()=>{
    console.log(`Server running at http://localhost:${PORT}`);
});