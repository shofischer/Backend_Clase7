/*¡Hola, chicas!
Hoy vamos a crear juntas  “Servidor TCP en Node.js con Eventos” ️
Objetivo: Implementa un servidor TCP en Node.js que gestione conexiones, reciba/envié datos y maneje eventos.
Requerimientos:
Configuración básica:
Usa el módulo net.
Escucha en el puerto 3000.
Eventos del Socket (por cliente):
Registra conexiones, datos recibidos (convertidos a texto), cierres y errores.
Responde al cliente con "Mensaje recibido por el servidor" tras recibir datos.
Cierra la conexión automáticamente tras 5 segundos de inactividad (timeout).
Eventos del Servidor:
Muestra mensajes al iniciar (listening), al conectarse un cliente (connection), ante errores y al cerrarse.*/

// Paso 1: Importar el módulo net
const net = require('net');
const PORT = 3000;

// Paso 2: Crear el servidor TCP
const server = net.createServer((socket) => {
    console.log('Cliente conectado');

    // Evento: Datos recibidos
    socket.on('data', (data) => {
        // Dar afirmación sobre los datos recibidos y convertir a texto
        console.log('Datos recibidos:', data.toString());
        // Responder al cliente que el servidor ha recibido el mensaje
        socket.write('Mensaje recibido por el servidor');
    });

    // Evento: Cierre de conexión del cliente
    socket.on('close', () => {
        console.log('Cliente desconectado');
    });

    // Evento: Errores en la conexión
    socket.on('error', (err) => {
        console.error('Error en la conexión:', err);
    });

    // Timeout: Cerrar conexión tras 5 segundos de inactividad
    socket.setTimeout(5000);
    socket.on('timeout', () => {
        console.log('Cierre por inactividad');
        socket.end();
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