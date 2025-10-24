/*Crea un servidor TCP que lleve un contador de cuántos clientes se han
conectado. Cada vez que un nuevo cliente se conecta, el servidor debe
enviarle un mensaje indicando cuántos clientes se han conectado hasta
ese momento. Cuando un cliente se desconecta, el servidor debe reducir
el contador.
Requisitos:
• Usa una variable global para mantener el contador de conexiones.
• Usa el evento connection para incrementar el contador y enviar el
mensaje al cliente.
• Usa el evento close para reducir el contador cuando un cliente se
desconecta.
*/

const net = require('net');
const PORT = 3000;

let contadorClientes = 0;

const server = net.createServer((socket) => {
    contadorClientes++;
    console.log('Cliente conectado. Total de clientes:', contadorClientes);
    socket.write('Número de clientes conectados: ' + contadorClientes);

    // Evento: Cierre de conexión del cliente
    socket.on('close', () => {
        contadorClientes--;
        console.log('Cliente desconectado. Total de clientes:', contadorClientes);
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