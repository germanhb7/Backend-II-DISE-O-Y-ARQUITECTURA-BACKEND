🖥️ Mundo PC
CRUD de Usuarios con Autenticación JWT
Entrega MongoDB + Express + Handlebars

Este proyecto forma parte de la entrega del curso de Backend en Coderhouse.
La consigna fue implementar un sistema de registro, login, autenticación y autorización de usuarios usando Passport, JWT y bcrypt, sobre el ecommerce base “Mundo PC”.

🚀 Descripción general

El proyecto incluye todo el desarrollo del ecommerce Mundo PC con:

CRUD completo de productos y carritos.

Vistas con Handlebars.

Sistema de usuarios con autenticación segura.

Login con token JWT.

Ruta /api/sessions/current para validar el usuario autenticado.

Scripts de prueba con node-fetch para comprobar el login y el token.

📦 APIs del Proyecto
🧩 API de Products

Paginación con limit, page, sort, query.

Filtros por categoría y disponibilidad.

Ordenamiento por precio ascendente/descendente.

Estructura de respuesta completa.

🛒 API de Carts

Todos los endpoints CRUD implementados.

Populate en productos del carrito.

Gestión completa de carritos.

👤 API de Users (nueva entrega)

Modelo User con todos los campos requeridos.

Encriptación de contraseña con bcrypt.

Estrategias de Passport Local y JWT.

Ruta /api/sessions/login que genera token.

Ruta /api/sessions/current protegida con JWT.

🧩 Dependencias principales

Instalar las dependencias con:

npm install


Si alguna falta, asegurate de tener:

npm install express mongoose bcrypt passport passport-jwt passport-local jsonwebtoken dotenv express-handlebars cookie-parser node-fetch

⚙️ Configuración del entorno

Crear un archivo .env en la raíz del proyecto con las variables necesarias:

PORT=3001
MONGO_URI=mongodb+srv://<usuario>:<contraseña>@cluster.mongodb.net/mundopc
JWT_SECRET=tu_clave_secreta_aqui

🧠 Modelo de Usuario

Ubicación: src/models/user.model.js

const userSchema = new mongoose.Schema({
  first_name: String,
  last_name: String,
  email: { type: String, unique: true },
  age: Number,
  password: String, // hash con bcrypt
  cart: { type: mongoose.Schema.Types.ObjectId, ref: 'Cart' },
  role: { type: String, default: 'user' }
});


Las contraseñas se encriptan usando bcrypt.hashSync() antes de guardarse en la base de datos.

🔑 Rutas principales (usuarios)
1. Registro

POST /api/sessions/register

Body:

{
  "first_name": "German",
  "last_name": "Barreto",
  "email": "german@test.com",
  "age": 30,
  "password": "123456"
}

2. Login

POST /api/sessions/login

Body:

{
  "email": "german@test.com",
  "password": "123456"
}


Respuesta esperada:

{
  "status": "success",
  "token": "<token_jwt_generado>"
}

3. Usuario actual (ruta protegida)

GET /api/sessions/current

Header:

Authorization: Bearer <token>


Respuesta esperada:

{
  "status": "success",
  "user": {
    "first_name": "German",
    "last_name": "Barreto",
    "email": "german@test.com",
    "role": "user"
  }
}

🧪 Scripts de prueba incluidos
▶️ testLogin.js

Hace un POST al endpoint /api/sessions/login con un usuario de prueba y muestra el token JWT en consola.

▶️ testCurrent.js

Usa un token JWT (copiado del login) para hacer GET a /api/sessions/current y mostrar los datos del usuario logueado.

También hay archivos seedUsers.js, seedProducts.js, y seedCarts.js para poblar la base de datos con datos iniciales.

🌐 Endpoints principales del proyecto

API Products: http://localhost:3001/api/products

API Carts: http://localhost:3001/api/carts

API Sessions: http://localhost:3001/api/sessions

Vista Products: http://localhost:3001/products

Vista Carrito: http://localhost:3001/carts/{cartId}

🏁 Cómo ejecutar el proyecto

Instalar dependencias:

npm install


Configurar el archivo .env.

Iniciar el servidor:

npm run dev


Probar las rutas con Postman o ejecutando:

node testLogin.js
node testCurrent.js

🧰 Tecnologías utilizadas

Node.js + Express

MongoDB + Mongoose

Passport (Local y JWT)

Bcrypt

Handlebars

Dotenv

JWT (jsonwebtoken)

Node Fetch (para testeo rápido)

✍️ Autor

German Barreto
Curso: Backend - Coderhouse
Entrega: CRUD de Usuarios + Autenticación JWT