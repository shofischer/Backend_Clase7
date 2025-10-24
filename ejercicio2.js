/*Consigna:
Crea un servidor TCP que cierre automáticamente la conexión con un
cliente si no recibe datos en un período de 10 segundos. Si el cliente
envía datos antes de que se cumpla el tiempo, el servidor debe reiniciar
el contador de tiempo.
Requisitos:
• Usa el método socket.setTimeout() para establecer un tiempo de
espera.
• Usa el evento timeout para cerrar la conexión si se alcanza el
tiempo límite.
• Usa el evento data para reiniciar el contador de tiempo cada vez
que se reciben datos.*/

const net = require('net');
const PORT = 3000;

const server = net.createServer((socket) => {
    console.log('Cliente conectado');

    // Establecer tiempo de espera de 10 segundos
    socket.setTimeout(10000);

    // Evento: Datos recibidos
    socket.on('data', (data) => {
        console.log('Datos recibidos:', data.toString());
        socket.write('Mensaje recibido por el servidor');
        // Reiniciar el temporizador
        socket.setTimeout(10000);
    });

    // Evento: Cierre de conexión del cliente
    socket.on('close', () => {
        console.log('Cliente desconectado');
    });

    // Evento: Errores en la conexión
    socket.on('error', (err) => {
        console.error('Error en la conexión:', err);
    });

    // Evento: Timeout
    socket.on('timeout', () => {
        console.log('Cierre por inactividad');
        socket.end();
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