//===================================node js=================================

// const http = require("http");
// const hostname = "127.0.0.1";
// const port = 3000;
// const server = http.createServer((req, res) => {
//   res.statusCode = 200;
//   res.setHeader("Content-Type", "text/plain");
//   res.end("Hello World");
// });
// server.listen(port, hostname, () => {
//   console.log(`Server running at http://${hostname}:${port}/`);
// });

//===============================express js=======================
//1.methode

// const express = require("express");
// const app = express();
// const port = 3000;

// app.get("/", (req, res) => {
//   res.send("Hello World!");
// });

// app.post("/", (req, res) => {
//   res.send("Got a POST request");
// });

// app.put("/user", (req, res) => {
//   res.send("Got a PUT request at /user");
// });

// app.delete("/user", (req, res) => {
//   res.send("Got a DELETE request at /user");
// });

// app.listen(port, () => {
//   console.log(`Example app listening on port ${port}`);
// });

//===========================================================================================

// const express = require("express");
// const app = express();
// const port = 3000;

// app.get("/student", (req, res) => {
//   res.send("Hello World!");
// });

// app.post("/student", (req, res) => {
//   res.send("Got a POST request");
// });

// app.put("/student", (req, res) => {
//   res.send("Got a PUT request at /user");
// });

// app.delete("/student", (req, res) => {
//   res.send("Got a DELETE request at /user");
// });

// app.get("/address", (req, res) => {
//   res.send("Hello World!");
// });

// app.post("/address", (req, res) => {
//   res.send("Got a POST request");
// });

// app.put("/address", (req, res) => {
//   res.send("Got a PUT request at /user");
// });

// app.delete("/address", (req, res) => {
//   res.send("Got a DELETE request at /user");
// });

// app.listen(port, () => {
//   console.log(` app listening on port ${port}`);
// });

//======================2 type methode use )
//2nd methode    app.route method use=====================

// const express = require("express");
// const app = express();
// const port = 3000;

// app
//   .route("/book")
//   .get((req, res) => {
//     res.send("Get a random book");
//   })
//   .post((req, res) => {
//     res.send("Add a book");
//   })
//   .put((req, res) => {
//     res.send("Update the book");
//   });

// app.listen(port, () => {
//   console.log(` app.route ${port}`);
// });

//=========================3rd methode-express.route=================

//==3rd methode always write new folder bcz its a routes,folder is student.route.js

//1st step

// const express = require("express");
// const app = express();
// const port = 3000;

// const studentRouter = express.Router();
// app.use("/student", studentRouter);

// studentRouter.get("/", (req, res) => {
//   res.send({
//     message: "got a request",
//     Url: req.baseUrl,
//     Methode: req.method,
//   });
// });
// studentRouter.post("/", (req, res) => {
//   res.send({
//     message: "got post request",
//     Url: req.baseUrl,
//     Methode: req.method,
//   });
// });
// studentRouter.put("/", (req, res) => {
//   res.send({
//     message: "got put request",
//     Url: req.baseUrl,
//     Methode: req.method,
//   });
// });

// app.listen(port, () => {
//   console.log(` express.router ${port}`);
// });

//2nd step-------------routes-------------------

// refer by student.route.js

// import express from "express";
// import { studentRouter } from "./src/routes/student.route.js";

// const app = express();
// const port = 3000;

// app.use("/student", studentRouter);

// app.listen(port, () => {
//   console.log(` app is running ${port}`);
// });

//3rd step

//separate out handller----refer by student.controller.js============

// import express from "express";
// import { studentRouter } from "./src/routes/student.route.js";

// const app = express();
// const port = 3000;

// app.use("/student", studentRouter);

// app.listen(port, () => {
//   console.log(` app is running ${port}`);
// });

//                           =======================dotenv file=============

// import dotenv from "dotenv";
// import express from "express";
// import { studentRouter } from "./src/routes/student.route.js";
// dotenv.config();

// const app = express();
// //const port = 3000;             refer by .env file

// app.use("/student", studentRouter);

// app.listen(process.env.PORT, () => {
//   console.log(` app is running ${process.env.PORT}`);
// });

//                          =====================middleware=========================

//it is a functinon ,set of fun that will executed when we have complete request responce cycle
// when u r sending a request so before getting a responce we r going to a setup of fun those set of fun getting execute
//in order complete responce cycle, so those set of fun  are known as middleware
//parsing body(nxt)->logging(nxt)->setting headers()nxt->routers(res.send)

//1st example)

// import express from "express";
// const app = express();

// const myLogger = function (req, res, next) {
//   console.log("LOGGED");
//   next();
// };

// app.use(myLogger);

// app.get("/", (req, res) => {
//   res.send("Hello World!");
// });

// app.listen(3000, () => {
//   console.log(`app is running on 3000`);
// });

//2nd example)
// import express from "express";
// const app = express();

// const requestTime = function (req, res, next) {
//   req.requestTime = Date.now();
//   next();
// };

// app.use(requestTime);

// app.get("/", (req, res) => {
//   let responseText = "Hello World!<br>";
//   responseText += `<small>Requested at: ${req.requestTime}</small>`;
//   res.send(responseText);
// });

// app.listen(3000); // output will be check postman

//                                        application middleware

//1st example

// her we can use application middleware bcz make use of  application object ,call the use methode and to call the http methode

// import express from "express";
// const app = express();

// app.use(
//   "/user/:id",
//   (req, res, next) => {
//     console.log("Request URL:", req.originalUrl);
//     next();
//   },
//   (req, res, next) => {
//     console.log("Request Type:", req.method);
//     next();
//   }
// );

// app.listen(3000); // output will be check postman, localhost/3000/user/1 and then check terminal output

//2nd example

// import express from "express";
// const app = express();
// app.get(
//   "/user/:id",
//   (req, res, next) => {
//     console.log("ID:", req.params.id);
//     next();
//   },
//   (req, res, next) => {
//     res.send("User Info");
//   }
// );

// // handler for the /user/:id path, which prints the user ID
// app.get("/user/:id", (req, res, next) => {
//   res.send(req.params.id);
// });

// app.listen(3000); //output will be checked postman

//3rd example

// import express from "express";
// const app = express();
// app.get(
//   "/user/:id",
//   (req, res, next) => {
//     console.log("ID:", req.params.id);
//     next();
//   },
//   (req, res, next) => {
//     console.log("second miidlleware"); //   check to upper example refer
//     next();
//   }
// );

// // handler for the /user/:id path, which prints the user ID
// app.get("/user/:id", (req, res, next) => {
//   res.send(req.params.id);
// });

// app.listen(3000); //output will be checked postman

//4th example

// import express from "express";
// const app = express();

// app.get(
//   "/user/:id",
//   (req, res, next) => {
//     // if the user ID is 0, skip to the next route
//     if (req.params.id === "0") next("route");
//     // otherwise pass the control to the next middleware function in this stack
//     else next();
//   },
//   (req, res, next) => {
//     // send a regular response
//     res.send("regular");
//   }
// );

// // handler for the /user/:id path, which sends a special response
// app.get("/user/:id", (req, res, next) => {
//   res.send("special");
// });

// app.listen(3000); //postman- localhost/user/0 then output will be "special" and localhost/user/2 then output will
// // be "regular"

//                                      Router level middlewar
// this middleware use of express. router class object

// import express from "express";
// const app = express();
// const router = express.Router();

// // a middleware function with no mount path. This code is executed for every request to the router
// router.use((req, res, next) => {
//   console.log("Time:", Date.now());
//   next();
// });

// // a middleware sub-stack shows request info for any type of HTTP request to the /user/:id path
// router.use(
//   "/user/:id",
//   (req, res, next) => {
//     console.log("Request URL:", req.originalUrl);
//     next();
//   },
//   (req, res, next) => {
//     console.log("Request Type:", req.method);
//     next();
//   }
// );

// // a middleware sub-stack that handles GET requests to the /user/:id path
// router.get(
//   "/user/:id",
//   (req, res, next) => {
//     // if the user ID is 0, skip to the next router
//     if (req.params.id === "0") next("route");
//     // otherwise pass control to the next middleware function in this stack
//     else next();
//   },
//   (req, res, next) => {
//     // render a regular page
//     res.render("regular");
//   }
// );

// // handler for the /user/:id path, which renders a special page
// router.get("/user/:id", (req, res, next) => {
//   console.log(req.params.id);
//   res.render("special");
// });

// // mount the router on the app
// app.use("/", router);

// app.listen(3000);

//note:-
// if u through the careplan repo if u see the route defination, so there also that express.route has been use,
// so new router instance has been created express.router, then if u see for that http methode they have use sequence
//of middleware 1st miidleware going to authorised the user ,once user has been authanticate then request send controller

//                            JWT token- json web token

//           header.playload.singnature
//           xxxx.yyyy.zzzz

// header define = algoritm and type : {"alg":"HS256","typ":"JWT"}
//playload define =Data    :{"sub":"12345","name":"john Doe","iat":14567}  iat= issued at time ,time is specified
//singnature  = header we are going to encode the we are going to apply the .  then playload going to encode then with
// the help of algorithm  and this secrete key we are going to generate # value

//1st all install the jsontoken
// npm install jsontoken

// 1st example

// import jwt from "jsonwebtoken";

//create token
// var token = jwt.sign({ name: "node.js" }, "privateKey", { expiresIn: 60 });
// console.log(token);
// //verify token
// var decoded = jwt.verify(token, "privateKey"); // creat token and verify token privateKey is same
// console.log(decoded);

//2nd example

// import jwt from "jsonwebtoken";

// var token = jwt.sign({ name: "node.js" }, "privateKey", { expiresIn: 60 });
// console.log(token);
// //verify token

// try {
//   var decoded = jwt.verify(token, "privateKey"); // creat token and verify token privateKey is same
//   console.log("valid data");
// } catch (error) {
//   console.log("invalid data");
// }//                 output will be valid data

// import jwt from "jsonwebtoken";
// // missing middle statement so output is invalid data
// try {
//   var decoded = jwt.verify(token, "privateKey"); // creat token and verify token privateKey is same
//   console.log("valid data");
// } catch (error) {
//   console.log("invalid data");
// } //                 output is invalid dat

//2nd example

//pefer by student.route
// jwt--

// import { studentRouter } from "./src/routes/student.route.js";
// import express from "express";
// const app = express();
// const port = 3000;

// app.use(express.json()); // for parsing application /json
// app.use(express.urlencoded({ extends: true }));

// app.use("/student", studentRouter);

// app.listen(port, () => {
//   console.log(`jwt demo on ${port}`);
// });

//1st step:login handller call to login student methode to return service layer
//and service layer is going to whatever data sending (email,pass)
//creatJwtToken:it is simply make a sing methode
//post: localhost/student/login
//2nd step : creatation valid or user is authonticate then server is created  token then token will be retun client
//post:localhost/3000/student/login- authorization -bearertoken- token will be copy then .
//get: localhost/3000/student- bearertoken- copy past
