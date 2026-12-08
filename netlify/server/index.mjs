import { app } from "../../app.js";

//server
const server = app.listen(process.env.PORT, () => {
  console.log("running");
});

server.on("error", (err) => {
  console.error(err);
});
