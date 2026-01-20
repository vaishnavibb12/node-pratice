// External Module

const path = require("path");
const express = require("express");

const userRouter = require("./routes/userRouter");
const hostRouter = require("./routes/hostRouter");

const rootDir = require("./utils/pathUtil");
const app = express();

app.use((req, res, next) => {
  console.log(req.url, req.method);
  next();
});

app.use(express.urlencoded());
app.use(userRouter);
app.use("/host", hostRouter);

app.use(express.static(path.join(rootDir, "public")));

app.use((req, res, next) => {
  // res.status(404).sendFile(path.join(rootDir, "views", "404.html"));
  res.status(404).sendFile(path.join(rootDir, "views", "404.html"));
});

// app.get("/", (req, res, next) => {
//   console.log(req.url, req.method);
//   res.send(`
//     <h1>Welcome to airbnb</h1>
//     <a href="/host/add-home">Add Home</a>
//   `);
// });

// app.get("/host/add-home", (req, res, next) => {
//   res.send(`
//     <h1>Register your home here:</h1>
//     <form action="/host/add-home" method="POST">
//       <input
//         type="text"
//         name="houseName"
//         placeholder="Enter the name of your house"
//       />
//       <input type="submit" />
//     </form>
//   `);
// });

// app.post("/host/add-home", (req, res, next) => {
//   console.log(req.body);
//   res.send(`
//     <h1>home Register  here:</h1>
//      <a href="/">go Home</a>

//   `);
// });

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on address http://localhost:${PORT}`);
});
