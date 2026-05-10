DOCUMENTACIÓN API SHOWPASS



\# URL BASE



###### **http://localhost:3000/api**





\# ENDPOINTS DISPONIBLES



###### EVENTOS



\## Obtener eventos





###### ***GET***



***http://localhost:3000/api/eventos***



Respuesta esperada



\[

&#x20; {

&#x20;   "id": 1,

&#x20;   "nombre": "Circo Show",

&#x20;   "fecha": "2026-06-01",

&#x20;   "descripcion": "Evento principal Showpass"

&#x20; }

]



\---



\## Crear evento

###### 

###### ***POST***



***http://localhost:3000/api/eventos***



Body JSON



{

&#x20; "nombre": "Circo Show",

&#x20; "fecha": "2026-06-01",

&#x20; "descripcion": "Evento principal Showpass"

}



Respuesta esperada



{

&#x20; "mensaje": "Evento creado"

}



\---



\## Actualizar evento





###### ***PUT***



***http://localhost:3000/api/eventos/:id***



Ejemplo



http://localhost:3000/api/eventos/1



\---



\## Eliminar evento

###### 

###### ***DELETE***



***http://localhost:3000/api/eventos/:id***



Ejemplo



http://localhost:3000/api/eventos/1



\---



###### &#x20;USUARIOS



\## Registro de usuario



###### ***POST***



***http://localhost:3000/api/usuarios/registro***



Body JSON



{

&#x20; "nombre": "Estefania",

&#x20; "correo": "estefania@gmail.com",

&#x20; "password": "123456"

}



Respuesta esperada



{

&#x20; "mensaje": "Usuario registrado"

}



\---



\## Login de usuario



###### ***POST***



***http://localhost:3000/api/usuarios/login***



Body JSON



{

&#x20; "correo": "estefania@gmail.com",

&#x20; "password": "123456"

}



Respuesta esperada



{

&#x20; "mensaje": "Login exitoso"

}

