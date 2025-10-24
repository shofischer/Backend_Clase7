/*Crea un servidor TCP que permita a los clientes enviar comandos
simples. Dependiendo del comando recibido, el servidor debe realizar
una acción específica:
• Si el cliente envía "fecha", el servidor debe responder con la fecha y
hora actual.
• Si el cliente envía "ip", el servidor debe responder con la dirección
IP del cliente.
• Si el cliente envía "salir", el servidor debe cerrar la conexión.
• Para cualquier otro comando, el servidor debe responder
"Comando no reconocido".
Requisitos:
• Usa el evento data para recibir y procesar los comandos.
• Usa el método socket.write() para enviar respuestas.
• Usa el método socket.end() para cerrar la conexión cuando el
cliente envíe "salir".*/

const net = require('net');
const PORT = 3000;

const server = net.createServer((socket) => {
    console.log('Cliente conectado');

    // Evento: Datos recibidos
    socket.on('data', (data) => {
        const command = data.toString().trim();
        console.log('Comando recibido:', command);

        switch (command) {
            case 'fecha':
                socket.write('Fecha y hora actual: ' + new Date().toString());
                break;
            case 'ip':
                socket.write('Dirección IP del cliente: ' + socket.remoteAddress);
                break;
            case 'salir':
                socket.write('Cerrando conexión...');
                socket.end();
                break;
            default:
                socket.write('Comando no reconocido');
        }
    });

    // Evento: Cierre de conexión del cliente
    socket.on('close', () => {
        console.log('Cliente desconectado');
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