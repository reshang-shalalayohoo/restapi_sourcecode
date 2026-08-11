
const http = require("http");


const students = [
  { id: 1, name: "May Ann", course: "BSIT", year: 4, email: "mortelreshallyn.minsu.edu.ph", address: "Odiong Roxas, Or. Mindoro" },
  { id: 2, name: "Grace", course: "BSCpE", year: 1, email: "grace.minsu.edu.ph", address: "Unknown" },
];

const server = http.createServer((req, res) => {
  const url = req.url;
  const method = req.method;

  res.setHeader("Content-Type", "application/json");

  let body = "";
  req.on("data", (chunk) => (body += chunk));
  req.on("end", () => {

    if (method === "GET" && url === "/") {
      res.setHeader("Content-Type", "text/html");
      res.writeHead(200);
      res.end(`
        <!DOCTYPE html>
        <html>
        <head>
          <title>Server Status</title>
          <style>
            body {
              background-color: black;
              color: white;
              font-family: sans-serif;
              display: flex;
              flex-direction: column;
              align-items: center;
              justify-content: center;
              height: 100vh;
              margin: 0;
            }
          </style>
        </head>
        <body>
          <h1>Server is successfully running!</h1>
          <p>Check the console for API endpoints.</p>
        </body>
        </html>
      `);
      return;
    }

    if (method === "GET" && url === "/api/students/1") {
      res.writeHead(200);
      res.end(JSON.stringify(students[0], null, 2));
      return;
    }


    if (method === "POST" && url === "/api/students") {
      const newStudent = JSON.parse(body || "{}");
      newStudent.id = students.length + 1;
      res.writeHead(201);
      res.end(JSON.stringify(newStudent, null, 2));
      return;
    }


    if (method === "PUT" && url === "/api/students/1") {
      const authHeader = req.headers["authorization"];
      if (!authHeader) {
        res.writeHead(401);
        res.end(JSON.stringify({
          error: "Unauthorized",
          message: "Authentication is required. Please provide a valid API key or token.",
        }, null, 2));
        return;
      }
      res.writeHead(200);
      res.end(JSON.stringify({ message: "Student updated successfully." }, null, 2));
      return;
    }


    if (method === "PATCH" && url.startsWith("/api/students/")) {
      const id = parseInt(url.split("/").pop());
      const student = students.find((s) => s.id === id);
      if (!student) {
        res.writeHead(404);
        res.end(JSON.stringify({
          error: "Not Found",
          message: `Student with ID ${id} does not exist.`,
        }, null, 2));
        return;
      }
      const updates = JSON.parse(body || "{}");
      Object.assign(student, updates);
      
      res.writeHead(200);
      res.end(JSON.stringify(student, null, 2));
      return;
    }


    if (method === "DELETE" && url === "/api/students") {
      res.writeHead(405);
      res.end(JSON.stringify({
        error: "Method Not Allowed",
        message: "DELETE is not allowed on /api/students. Use GET to list or POST to create.",
        allowedMethods: ["GET", "POST"],
      }, null, 2));
      return;
    }


    if (method === "POST" && url === "/graphql") {
      const parsed = JSON.parse(body || "{}");
      res.writeHead(200);
      res.end(JSON.stringify({
        data: {
          student: students[0],
        },
      }, null, 2));
      return;
    }


    res.writeHead(404);
    res.end(JSON.stringify({ error: "Route not found" }, null, 2));
  });
});

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`\nServer is running at http://localhost:${PORT}\n`);
  console.log("=== Postman Test Guide ===\n");
  console.log("REST API Endpoints:");
  console.log("  200 OK            →  GET    http://localhost:3000/api/students/1");
  console.log("  201 Created       →  POST   http://localhost:3000/api/students");
  console.log("  401 Unauthorized  →  PUT    http://localhost:3000/api/students/1");
  console.log("  404 Not Found     →  PATCH  http://localhost:3000/api/students/1234");
  console.log("  405 Not Allowed   →  DELETE http://localhost:3000/api/students");
  console.log("\nGraphQL Endpoint:");
  console.log("  SEND/RECEIVE      →  POST   http://localhost:3000/graphql");
  console.log("\nPress Ctrl+C to stop the server.\n");
});
