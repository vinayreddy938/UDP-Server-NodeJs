import dgram from "dgram";

const socket = dgram.createSocket("udp4"); //it creates socket for udp4 protocol. but what is socket?socket is an endpoint for sending or receiving data across a computer network. It is a software structure that allows communication between different processes or devices over a network. In this case, the socket is created using the dgram module in Node.js, which provides an implementation of the User Datagram Protocol (UDP). The socket can be used to send and receive messages over the network using the UDP protocol.
 socket.on("message", (msg, rinfo) => {
  console.log(`Received message: ${msg} from ${rinfo.address}:${rinfo.port}`);
 });

socket.bind(41234, () => {
  console.log("UDP server is listening on port 41234");
}); 
// it defaults to 0.0.0, which means it will listen on all available network interfaces. If you want to specify a specific IP address to bind to, you can pass it as the second argument to the bind method, like this: socket.bind(41234, "127.0.0.1");
//but for udp protcol, we didn't send a request on using browser, we need to use a client to send a message to the server. We can use the dgram module to create a client and send a message to the server. Here is an example of how to create a client and send a message to the server:
// or use mobile app like udp client to send message to the server.
// udp is not duplex, which means that it does not establish a connection between the client and server. Instead, it simply sends messages to the specified address and port without waiting for a response. This makes it faster than TCP, but it also means that there is no guarantee that the message will be delivered or that it will arrive in the correct order.