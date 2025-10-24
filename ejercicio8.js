/*Crea un servidor TCP que requiera que los clientes se autentiquen antes
de poder enviar mensajes. El servidor debe solicitar un nombre de
usuario y una contraseña. Si las credenciales son correctas, el servidor
debe permitir que el cliente envíe mensajes. Si no, debe cerrar la
conexión.
Requisitos:
• Usa el evento data para recibir las credenciales y validarlas.
• Usa el método socket.write() para solicitar credenciales y enviar
mensajes de éxito/error.
• Usa el método socket.end() para cerrar la conexión si las
credenciales son incorrectas.
*/

const net = require('net');
const PORT = 5000;

const server = net.createServer((socket) => {
    console.log('Cliente conectado');

    // Solicitar credenciales
    socket.write('Por favor, ingrese su nombre de usuario: ');

    let username = '';
    let password = '';

    socket.on('data', (data) => {
        const message = data.toString().trim();

        if (!username) {
            username = message;
            socket.write('Por favor, ingrese su contraseña: ');
        } else if (!password) {
            password = message;
            // Validar credenciales
            if (username === 'usuario' && password === 'contraseña') {
                socket.write('Autenticación exitosa. Puede enviar mensajes.\n');
            } else {
                socket.write('Credenciales incorrectas. Conexión cerrada.\n');
                socket.end();
            }
        } else {
            // Aquí se puede manejar el envío de mensajes
            console.log('Mensaje del cliente:', message);
        }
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