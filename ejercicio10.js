/*Consigna:
Crea un servidor TCP que almacene un historial de los últimos 10
mensajes enviados por los clientes. Cuando un nuevo cliente se conecte,
el servidor debe enviarle el historial de mensajes. Los mensajes deben
almacenarse en memoria y actualizarse cada vez que un cliente envía un
nuevo mensaje.
Requisitos:
• Usa un array para almacenar el historial de mensajes.
• Usa el evento data para recibir mensajes y actualizar el historial.
• Usa el método socket.write() para enviar el historial al cliente
cuando se conecta.
• Limita el historial a los últimos 10 mensajes.*/

const net = require('net');
const PORT = 7000;
const MAX_HISTORY = 10;
let messageHistory = []; // Array para almacenar el historial de mensajes

const server = net.createServer((socket) => {
    console.log('Cliente conectado');

    // Enviar historial de mensajes al nuevo cliente
    messageHistory.forEach((message) => {
        socket.write(message);
    });

    socket.on('data', (data) => {
        const message = data.toString().trim();
        console.log('Mensaje recibido:', message);

        // Actualizar historial de mensajes
        messageHistory.push(message);
        if (messageHistory.length > MAX_HISTORY) {
            messageHistory.shift(); // Eliminar el mensaje más antiguo
        }

        // Notificar a todos los clientes sobre el nuevo mensaje
        server.getConnections((err, count) => {
            if (err) {
                console.error('Error al obtener conexiones:', err);
                return;
            }
            console.log('Número de clientes conectados:', count);
        });
    });

    socket.on('close', () => {
        console.log('Cliente desconectado');
    });

    socket.on('error', (err) => {
        console.error('Error en la conexión:', err);
    });
});

// Iniciar el servidor
server.listen(PORT, () => {
    console.log('Servidor escuchando en el puerto', PORT);
});

// Eventos del Servidor
server.on('listening', () => {
    console.log('El servidor está listo para aceptar conexiones');
});

server.on('connection', (socket) => {
    console.log('Nuevo cliente conectado');
});

server.on('error', (err) => {
    console.error('Error del servidor:', err);
});

server.on('close', () => {
    console.log('Servidor cerrado');
});