const hhtp = require('http');
const server = hhtp.createServer((req,res)=>{
if(req.url === '/'){
    res.end('welcome to our home page');
}
if(req.url === '/about'){
    res.end('welcome to our about page');
}
//res.write('welcome to our home page');
res.end(`
<h1>oops!</h1>
<p>we can't seem to find the page you are looking for</p>
<a href="/">back home</a>
`);
})
server.listen(5000);
 