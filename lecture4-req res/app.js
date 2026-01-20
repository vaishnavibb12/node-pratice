const http = require("http");

const server = http.createServer((req, res) => {
  console.log(req.headers, req.method, req.url);

  if (req.url === "/") {
    res.setHeader("Content-Type", "text/html");
    res.write("<html>");
    res.write("<head><title>my home</title></head>");
    res.write("<body><h1>like home</h1></body>");
    res.write("</html>");
    return res.end();
  } else if (req.url === "/products") {
    res.setHeader("Content-Type", "text/html");
    res.write("<html>");
    res.write("<head><title>my produts</title></head>");
    res.write("<body><h1>like product</h1></body>");
    res.write("</html>");
    return res.end();
  }
  res.setHeader("Content-Type", "text/html");
  res.write("<html>");
  res.write("<head><title>my node</title></head>");
  res.write("<body><h1>like share subscribe</h1></body>");
  res.write("</html>");
  res.end();
});

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`server running address http://localhost:${PORT} `);
});
