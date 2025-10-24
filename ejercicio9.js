/*Crea un servidor TCP que permita a los clientes enviar un archivo de
texto al servidor. El servidor debe guardar el archivo en el sistema y
notificar al cliente cuando la transferencia se haya completado. Además,
el servidor debe verificar que el archivo no exceda un tamaño máximo
de 1 MB.
Requisitos:
• Usa el evento data para recibir el archivo en trozos (chunks).
• Usa el método socket.write() para notificar al cliente sobre el
progreso de la transferencia.
• Usa el método fs.writeFile() para guardar el archivo en el servidor.
• Si el archivo excede 1 MB, cierra la conexión y notifica al cliente.*/

const net = require('net');
const fs = require('fs');
const PORT = 6000;
const MAX_SIZE = 1 * 1024 * 1024; // 1 MB

const server = net.createServer((socket) => {
    console.log('Cliente conectado');

    let fileSize = 0;
    const writeStream = fs.createWriteStream('archivo_recibido.txt');

    socket.on('data', (chunk) => {
        fileSize += chunk.length;
        if (fileSize > MAX_SIZE) {
            socket.write('El archivo excede el tamaño máximo permitido de 1 MB.\n');
            socket.end();
            return;
        }
        writeStream.write(chunk);
        socket.write(`Recibido ${chunk.length} bytes. Tamaño total: ${fileSize} bytes.\n`);
    });

    socket.on('end', () => {
        writeStream.end();
        socket.write('Transferencia completada.\n');
        console.log('Transferencia completada.');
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