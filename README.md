# UDP Server in Node.js using dgram

## Overview

This project demonstrates how to create a UDP server using Node.js and the built-in `dgram` module.

Unlike TCP, UDP is a connectionless protocol. A client can send messages to a server without establishing a connection first. The server does not need to acknowledge receipt, and the client does not wait for a response.

---

## What We Learned

### 1. Creating a UDP Socket

The first step is to create a socket using the `dgram` module.

```javascript
import dgram from "node:dgram";

const socket = dgram.createSocket("udp4");
```

A socket acts as a communication endpoint that can send and receive UDP packets.

---

### 2. Binding the Socket to a Port

To receive messages, the socket must be bound to a port.

```javascript
socket.bind(4000);
```

Binding associates the socket with a specific port on the machine.

---

### 3. Using 0.0.0.0

When the server is bound to `0.0.0.0`, it listens on all available network interfaces.

```javascript
socket.bind(4000, "0.0.0.0");
```

This allows devices on the same network to send messages to the server using the server machine's private IP address.

---

### 4. Testing with a Mobile UDP Client

To test the server:

1. Connect both the computer and mobile device to the same Wi-Fi network.
2. Find the computer's private IP address.
3. Open a UDP client application on the mobile device.
4. Enter:

   * Server IP: Computer's private IP
   * Port: 4000
5. Send a message.

The server successfully receives messages sent from the mobile device.

---

### 5. Understanding UDP Communication

UDP is a connectionless protocol.

Characteristics of UDP:

* No connection establishment.
* No handshake process.
* No guarantee that packets will arrive.
* No guarantee of packet order.
* Faster than TCP due to low overhead.
* Suitable for real-time applications such as gaming, video streaming, and voice communication.

---

### 6. Server Availability

In UDP, the client can send packets even if the server is not running.

For example:

* Client sends a message.
* Server may not exist.
* Network still attempts delivery.
* No error is guaranteed to be returned to the client.

This behavior is different from TCP, where a connection must first be established.

---

### 7. UDP is Not Like TCP

TCP:

* Connection-oriented.
* Three-way handshake.
* Reliable delivery.
* Client waits for acknowledgments.
* Full-duplex communication.

UDP:

* Connectionless.
* No handshake.
* No acknowledgments.
* No reliability guarantees.
* Messages are sent independently.

---

## Conclusion

In this project, we learned how to:

* Create a UDP socket using the `dgram` module.
* Bind the socket to a port.
* Listen on all network interfaces using `0.0.0.0`.
* Send messages from a mobile UDP client using the server's private IP address.
* Understand the connectionless nature of UDP.
* Compare UDP communication with TCP communication.

This project provides a basic foundation for building real-time networking applications using UDP in Node.js.
