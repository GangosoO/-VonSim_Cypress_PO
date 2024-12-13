# 1.- Pruebas Automatizadas VonSim ⚡
Bienvenidos al script diseñado especialmente para el equipo de Koibanx. Este documento tiene como objetivo proporcionar una guía detallada para abordar las tareas y desafío de la prueba tecnica, Para esta gestión Realizaremos una pruebas automatizada y lograr la resolución de problemas de software, este script está diseñado para optimizar nuestra eficiencia y lograr colaborar a futuro con los siguientes equipos de trabajo  ¡Sigamos adelante y hagamos que cada tarea sea un éxito!

# 2.- Como Clonar Repositorio 🔧

Abrimos Consola y Colocamos

`git init`

`git clone https://gitlab.com/kendellrs22/vonsim.git`

# 3.- Instalar dependencias del Script 📝

1 - Arrastramos carpeta vonsim al gestor de Codigo

2 - Reinstalamos Cypress en la consola del gestor de Codigo 

 `npm install cypress --save-dev`

# 4.- Como Ejecutar Script 💻

1 - En la Parte Superior Izquierda se encuentra un Folder llamado Cypress y dentro otro Folder llamado (cypress/e2e) dentro se encontraran todos los casos de pruebas 

![Reference Image](Imagenes/cypress.png) 

![Reference Image](Imagenes/e2e.png)

2 - Para Correr Pruebas UI Colocamos el Siguiente Comando

`npm run test`

esto nos abrira el enlace de Prueba UI

![Reference Image](Imagenes/UI.png) 

![Reference Image](Imagenes/Spec.png) 

![Reference Image](Imagenes/PRUEBA.png) 

 # 5.- Cambiar el Ambiente 💼

Se le da Click en Cypress.config.js 

 ![Reference Image](Imagenes/baseUrl.png)

Buscamos 

baseUrl : `baseUrl: "http://localhost:5173/"`

se pueden cambiar por el ambiente deseado

 # 6.- Cambiar Datos de prueba 📝

 En la Parte Superior Izquierda se encuentra un Folder llamado Cypress y dentro otro Folder llamado (Support/POM) dentro se encontraran todos los datos de Prueba dependiendo Funcionalidad 
 
![Reference Image](Imagenes/pom.png)

![Reference Image](Imagenes/PAGE.png)

![Reference Image](Imagenes/DATOS.png)

