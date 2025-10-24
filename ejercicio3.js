/*Crea un servidor TCP que permita a los clientes enviar mensajes. El
servidor debe responder con un mensaje personalizado dependiendo
del contenido del mensaje recibido:
• Si el cliente envía "Hola", el servidor debe responder
"¡Bienvenido!".
• Si el cliente envía "Adiós", el servidor debe responder "¡Hasta
luego!" y cerrar la conexión.
• Para cualquier otro mensaje, el servidor debe responder "Mensaje
recibido: [mensaje del cliente]".
Requisitos:
• Usa el evento data para recibir y procesar los mensajes del cliente.
• Usa el método socket.write() para enviar respuestas personalizadas.
• Usa el método socket.end() para cerrar la conexión cuando el
cliente envíe "Adiós".*/

const net = require('net');
const PORT = 3000;

const server = net.createServer((socket) => {
    console.log('Cliente conectado');

    // Evento: Datos recibidos
    socket.on('data', (data) => {
        const message = data.toString().trim();
        console.log('Datos recibidos:', message);

        if (message === 'Hola') {
            socket.write('¡Bienvenido!');
        } else if (message === 'Adiós') {
            socket.write('¡Hasta luego!');
            socket.end();
        } else {
            socket.write('Mensaje recibido: ' + message);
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