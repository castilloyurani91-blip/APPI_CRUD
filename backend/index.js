/**
 * Autora: Alexandra Martínez
 * Evidencia: GA4-220501096-AA1-EV01
 * Descripción:
 * Este archivo inicia el servidor, habilita JSON,
 * conecta con la base de datos y expone las rutas de usuarios y productos.
 */
const express = require('express');
const morgan = require('morgan');
const cors = require('cors');
const app = express( ) ; // la constante app tendrá ahora todo el funcionamiento del servidor
const mongoose = require('./database'); // no se quiere todo el archivo sino la conexión
/** * Se crea una REST API, es la manera de decirle al servidor que reciba y envíe datos */
// Configuraciones
app.set('port', process.env .PORT || 3000);
app .use(morgan('dev'));
app .use(express.json()); // método que ayuda a convertir el código para que el servidor pueda entender lo que viene del cliente.
app.use(cors()); // método para comunicar con el cliente
// rutas de nuestro servidor
app .use('/api/empleados',require('./routes/empleado.routes'));
// Iniciando el servidor
app.listen(app.get('port'), () => {// esta es una mejor manera de configurar el puerto
console.log('server activo en el puerto', app.get('port'));
});

app.use('/api/empleados', require('./routes/empleado.routes'));
app.use('/api/usuarios', require('./routes/usuario.routes'));
app.use('/api/productos', require('./routes/producto.routes'));


app.use('/api/auth', require('./routes/auth.routes'));
