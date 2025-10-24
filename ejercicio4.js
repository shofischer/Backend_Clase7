/*Crea un servidor TCP que maneje errores de conexión de manera
adecuada. Si ocurre un error en la conexión con un cliente, el servidor
debe imprimir un mensaje de error en la consola y cerrar la conexión con
ese cliente. Además, el servidor debe seguir funcionando y aceptando
nuevas conexiones.
Requisitos:
• Usa el evento error para detectar errores en la conexión.
• Usa el método socket.destroy() para cerrar la conexión en caso de
error.
• Asegúrate de que el servidor siga escuchando nuevas conexiones
después de manejar el error.*/

// Paso 1: Importar el módulo net
const net = require('net');
const PORT = 3000;

// Paso 2: Crear el servidor TCP
const server = net.createServer((socket) => {
    console.log('Cliente conectado');

    // Evento: Datos recibidos
    socket.on('data', (data) => {
        console.log('Datos recibidos:', data.toString());
        socket.write('Mensaje recibido por el servidor');
    });

    // Evento: Cierre de conexión del cliente
    socket.on('close', () => {
        console.log('Cliente desconectado');
    });

    // Evento: Errores en la conexión
    socket.on('error', (err) => {
        console.error('Error en la conexión:', err);
        socket.destroy();
    });
});

// Paso 3: Iniciar el servidor
server.listen(PORT, () => {
    console.log('Servidor escuchando en el puerto', PORT);
});

// Eventos del Servidor:
// Muestra mensajes al iniciar (listening), al conectarse un cliente (connection), ante errores y al cerrarse.

// Evento: Servidor escuchando
server.on('listening', () => {
    console.log('El servidor está listo para aceptar conexiones');
});

// Evento: Nuevo cliente conectado
server.on('connection', (socket) => {
    console.log('Nuevo cliente conectado');
});

// Evento: Error del servidor
server.on('error', (err) => {
    console.error('Error del servidor:', err);
});

// Evento: Servidor cerrado
server.on('close', () => {
    console.log('Servidor cerrado');
});