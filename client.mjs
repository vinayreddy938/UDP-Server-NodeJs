import dgram from "dgram";

const socket = dgram.createSocket("udp4");

socket.send("Hello, UDP server!", 41234, "localhost", (err) => {
  if (err) {
    console.error("Error sending message:", err);           
  } else {
    console.log("Message sent to UDP server");
  } 
  socket.close(); // Close the socket after sending the message
});