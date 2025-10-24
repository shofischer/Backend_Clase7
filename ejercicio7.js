/*Crea un servidor TCP que permita a múltiples clientes conectarse y enviar
mensajes. Cada mensaje enviado por un cliente debe ser retransmitido a
todos los demás clientes conectados. El servidor debe notificar cuando
un cliente se conecta o desconecta.
Requisitos:
• Usa un array para almacenar las conexiones de los clientes.
• Usa el evento data para recibir mensajes y retransmitirlos a todos
los clientes.
• Usa el evento end para eliminar a un cliente del array cuando se
desconecta.
• Notifica a los demás clientes cuando alguien se conecta o
desconecta.
*/

const net = require('net');
const PORT = 4000;
const clientes = []; // Array para almacenar las conexiones de los clientes

const server = net.createServer((socket) => {
    console.log('Cliente conectado');
    clientes.push(socket);
    // Notificar a otros clientes sobre la nueva conexión
    clientes.forEach((cliente) => {
        if (cliente !== socket) {
            cliente.write('Un nuevo cliente se ha conectado.\n');
        }
    });
    // Evento: Datos recibidos
    socket.on('data', (data) => {
        console.log('Datos recibidos:', data.toString());
        // Aquí se puede agregar la lógica para retransmitir el mensaje a otros clientes
        clientes.forEach((cliente) => {
            if (cliente !== socket) {
                cliente.write('Mensaje de un cliente: ' + data.toString());
            }
        });
    });

    // Evento: Cierre de conexión del cliente
    socket.on('close', () => {
        console.log('Cliente desconectado');
        clientes.splice(clientes.indexOf(socket), 1);
        clientes.forEach((cliente) => {
            cliente.write('Un cliente se ha desconectado.\n');
        });
    });

    // Evento: Errores en la conexión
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