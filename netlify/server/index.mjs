import { app } from "../../app.js";
//require("dotenv").config();

//server
const server = app.listen(process.env.PORT, () => {
  console.log("running");
});

server.on("error", (err) => {
  console.error(err);
});
