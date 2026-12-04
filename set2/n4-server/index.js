// ELEC 3 - Node.js Self-Paced Learning Assignment
// Name: Justine Barlaan
// Section: IV-BSIT B
// Activity Code: N4 - Server
// Date: December 4, 2026

const http = require('http');

const PORT = 8000;

// Put a title and content inside a HTML page
function makePage(title, content) {
  return `<!DOCTYPE html>
<html>
  <head>
    <title>${title}</title>
  </head>
  <body>
    <h1>${title}</h1>
    ${content}
    <hr>
    <p>Justine Barlaan - IV-BSIT B</p>
  </body>
</html>`;
}

//  function runs every time the browser sends a request
const server = http.createServer(function (request, response) {
  let statusCode = 200; // OK
  let page = '';

  // Simple routing: choose the page based on the requested URL
  if (request.url === '/') {
    page = makePage('Home Page', '<p>Name: Justine Barlaan</p><p>Section: IV-BSIT B</p>');
  } else if (request.url === '/about') {
    page = makePage('About Me', '<p>I am Justine Barlaan, a 4th year BSIT student in Pangasinan State University. I created simple web server using the Node.js.</p>');
  } else if (request.url === '/contact') {
    page = makePage('Contact', '<p>Name: Justine Barlaan</p> <p>GitHub: <a href="https://github.com/jxtin3">Visist Me!</a></p> <p> Address: Bugallon, Pangasinan </p> <p>Email: justinebarlaan@gmail.com</p>');
  } else {
    statusCode = 404;
    page = makePage('404', '<p>Page not found</p>');
  }

  // Set the status code and Content-Type header, then send the page
  response.writeHead(statusCode, { 'Content-Type': 'text/html' });
  response.end(page);
});

// Start the server and show message in terminal
server.listen(PORT, function () {
  console.log(`Server is running at http://localhost:${PORT}`);
  console.log('Press Ctrl + C to stop the server.');
});
