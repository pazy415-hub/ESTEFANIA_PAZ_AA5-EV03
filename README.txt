# API SHOWPASS – Servicios Web REST

## Tecnologías utilizadas

- Node.js
- Express
- MySQL
- Nodemon
- dotenv
- cors

---

## Instalación del proyecto

1. Clonar o descargar el proyecto

Ubicar el proyecto en una carpeta local.

---

2. Instalar dependencias

Ejecutar el siguiente comando en la terminal:

              npm install

---

3. Importar base de datos

Importar el archivo:

             showpass.sql

en MySQL Workbench o el gestor de base de datos utilizado.

---

4. Configurar conexión MySQL

Abrir el archivo:

           src/config/db.js

y configurar los datos de conexión correspondientes:

- host
- user
- password
- database

---

5. Ejecutar el proyecto

Ejecutar el siguiente comando:

          npx nodemon src/index.js

---

## URL base

                  http://localhost:3000/api

---

## Endpoints disponibles

# EVENTOS

---

### Obtener eventos

Método:
GET

URL:
http://localhost:3000/api/eventos

---

### Crear evento

Método:
POST

URL:
http://localhost:3000/api/eventos

Body JSON:

{
  "nombre": "Circo",
  "fecha": "2026-06-01",
  "descripcion": "Evento principal Showpass"
}

---

### Actualizar evento

Método:
PUT

URL:
http://localhost:3000/api/eventos/:id

---

### Eliminar evento

Método:
DELETE

URL:
http://localhost:3000/api/eventos/:id

---

# USUARIOS

---

### Registro de usuario

Método:
POST

URL:
http://localhost:3000/api/usuarios/registro

Body JSON:

{
  "nombre": "Estefania",
  "correo": "estefania@gmail.com",
  "password": "123456"
}

---

### Login de usuario

Método:
POST

URL:
http://localhost:3000/api/usuarios/login

Body JSON:

{
  "correo": "estefania@gmail.com",
  "password": "123456"
}

