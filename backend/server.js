const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const fs = require("fs");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static("public"));
app.use(express.json());

let orders = {};

/* CREATE ORDER */
app.post("/order", (req, res) => {
  const id = Date.now().toString();

  orders[id] = {
    id,
    item: req.body.item,
    lat: 16.5062,
    lng: 80.6480,
    status: "preparing"
  };

  res.json({ orderId: id });
});

/* GET ORDER */
app.get("/order/:id", (req, res) => {
  res.json(orders[req.params.id]);
});

/* SIMULATE RIDER MOVEMENT */
setInterval(() => {
  for (let id in orders) {

    let o = orders[id];

    if (o.status === "delivering") {

      o.lat += 0.0005;
      o.lng += 0.0005;

      io.emit("location", o);
    }
  }
}, 1000);

io.on("connection", (socket) => {
  console.log("Client connected");
});

server.listen(3000, () => console.log("Server running on 3000"));
