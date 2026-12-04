// ELEC 3 - Node.js Self-Paced Learning Assignment
// Name: Justine Barlaan
// Section: IV-BSIT B
// Activity Code: N6 - Middleware and API Testing
// Date: December 4, 2026

const http = require('http');

const PORT = 8000;

// data kept in an array
let students = [
  { id: 1, name: 'Justine Barlaan', course: 'BSIT', year: 4 },
  { id: 2, name: 'Maria Santos', course: 'BSIT', year: 3 },
  { id: 3, name: 'Juan Dela Cruz', course: 'BSmath', year: 2 }
];

// next new student
let nextId = 4;

// Middleware 1: log the date/time, method, and URL of every request
function logger(request, response, next) {
  const time = new Date().toLocaleString();
  console.log(`[${time}] ${request.method} ${request.url}`);
  next();
}

// Middleware 2: every response of this API is JSON
function jsonHeader(request, response, next) {
  response.setHeader('Content-Type', 'application/json');
  next();
}

// Send data with a status code (the header is already set by jsonHeader)
function sendJson(response, statusCode, data) {
  response.statusCode = statusCode;
  response.end(JSON.stringify(data, null, 2));
}

// Read the JSON body sent by the client, then give it to the callback function
function readBody(request, response, callback) {
  let body = '';

  // The body arrives in small pieces, so we join them
  request.on('data', function (chunk) {
    body += chunk;
  });

  // All pieces have arrived
  request.on('end', function () {
    let data;

    try {
      data = JSON.parse(body);
    } catch (error) {
      data = null;
    }

    if (data === null || typeof data !== 'object') {
      sendJson(response, 400, { message: 'Invalid JSON body' });
    } else {
      callback(data);
    }
  });
}

// GET /api/students - return all students
function getAllStudents(response) {
  sendJson(response, 200, students);
}

// POST /api/students - add a new student
function addStudent(request, response) {
  readBody(request, response, function (data) {
    if (!data.name || !data.course || !data.year) {
      sendJson(response, 400, { message: 'name, course, and year are required' });
      return;
    }

    const newStudent = { id: nextId, name: data.name, course: data.course, year: data.year };
    students.push(newStudent);
    nextId = nextId + 1;

    sendJson(response, 201, newStudent);
  });
}

// PUT /api/students/:id - update a student
function updateStudent(request, response, student) {
  readBody(request, response, function (data) {
    // Keep the old value if a new one was not sent
    student.name = data.name || student.name;
    student.course = data.course || student.course;
    student.year = data.year || student.year;

    sendJson(response, 200, student);
  });
}

// DELETE /api/students/:id - remove a student
function deleteStudent(response, student) {
  students = students.filter(function (item) {
    return item.id !== student.id;
  });

  sendJson(response, 200, { message: 'Student deleted', student: student });
}

// Choose what to do based on the URL and method
function handleRoutes(request, response) {
  const url = request.url;
  const method = request.method;

  // Routes for all students
  if (url === '/api/students') {
    if (method === 'GET') {
      getAllStudents(response);
    } else if (method === 'POST') {
      addStudent(request, response);
    } else {
      sendJson(response, 405, { message: 'Method not allowed' });
    }

  // Routes for one student, example: /api/students/2
  } else if (url.startsWith('/api/students/')) {
    const id = Number(url.replace('/api/students/', ''));
    const student = students.find(function (item) {
      return item.id === id;
    });

    if (!student) {
      sendJson(response, 404, { message: 'Student not found' });
    } else if (method === 'GET') {
      sendJson(response, 200, student);
    } else if (method === 'PUT') {
      updateStudent(request, response, student);
    } else if (method === 'DELETE') {
      deleteStudent(response, student);
    } else {
      sendJson(response, 405, { message: 'Method not allowed' });
    }

  // Any other URL
  } else {
    sendJson(response, 404, { message: 'Route not found' });
  }
}

// Every request goes through: logger -> jsonHeader -> routes
const server = http.createServer(function (request, response) {
  logger(request, response, function () {
    jsonHeader(request, response, function () {
      handleRoutes(request, response);
    });
  });
});

// Start the server and show a message in the terminal
server.listen(PORT, function () {
  console.log('N6 Middleware API - Justine Barlaan - IV-BSIT B');
  console.log(`Server is running at http://localhost:${PORT}/api/students`);
  console.log('Press Ctrl + C to stop the server.');
});
