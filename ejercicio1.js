/*Ejercicio 1: Servidor de Eco
Consigna:
Crea un servidor TCP que actúe como un servidor de eco. Cuando un
cliente se conecte, el servidor debe recibir los datos enviados por el
cliente y devolverlos exactamente igual (hacer un "eco"). Además, el
servidor debe imprimir en la consola cada vez que un cliente se conecta,
desconecta o envía datos.
Requisitos:
• Usa el evento connection para detectar nuevas conexiones.
• Usa el evento data para recibir datos del cliente.
• Usa el método socket.write() para enviar los datos de vuelta al
cliente.
• Usa los eventos end y close para manejar la desconexión del
cliente.*/

const net = require('net');
const PORT = 3000;

const server = net.createServer((socket) => {
    console.log('Cliente conectado:', socket.remoteAddress + ':' + socket.remotePort);

    socket.on('data', (data) => {
        console.log('Datos recibidos del cliente:', data.toString());
        socket.write(data);
    });

    socket.on('end', () => {
        console.log('Cliente desconectado:', socket.remoteAddress + ':' + socket.remotePort);
    });

    socket.on('error', (err) => {
        console.error('Error en la conexión con el cliente:', err);
    });
});

server.listen(PORT, () => {
    console.log('Servidor escuchando en el puerto', PORT);
});

server.on('connection', (socket) => {
    console.log('Nuevo cliente conectado:', socket.remoteAddress + ':' + socket.remotePort);
});

server.on('error', (err) => {
    console.error('Error en el servidor:', err);
});

server.on('close', () => {
    console.log('Servidor cerrado');
});