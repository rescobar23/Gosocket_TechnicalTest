# Proposito
Evaluación Técnica Fullstack

# Servicios y Tecnologías

Para esta evaluación, la documentacion indicaba que tecnologias/plataformas se utilizarian:
	- Node.js, lo use para encapsular la lógica de sincronización, procesamiento de solicitudes y persistencia local. La perisistencia local se trato en un archivo Json, lo cual permite, cero dependencias, sobrevive a reinicio y facil entendimiento
	- React, lo utilizé solo para la interfaz de usuario, alta de datos y mostrar datos, como desencadenar la sincronizacion a solicitud del usuario.
	- Backend con .Net, se uso un API para procesar/sincronizar las solicitudes a una Base de datos SQLite, utilizando Entity Framework, por su practicidad con la integracion con LINQ e indenpendencia del motor de datos.

# Ejecutar Servicios Localmente
Clonar Repositorio

Docker Desktop
	1. Crear contenedores: docker compose build
	2. Levantar servicios: docker compose up -d
	2.1 Para detener servicios: docker compose down
	3. Desde navegador:
		-> Frontend: http://localhost:3000
		-> Servicio node: http://localhost:4000
		-> API .Net 8: http://localhost:5000
	
Ejecucion Local(ambientación local)
	* Correr Backend-Service(.Net8)
		1. dotnet restore
		2. dotnet ef migrations add InitialCreate
		3. dotnet ef database update
		4. dotnet run
			-> API .Net 8: http://localhost:5000
	
	* Correr NodeJs Service
		1. npm install
		2. npm run dev
			-> Servicio node: http://localhost:4000
	
	* Correr FrontEnd - React
		1. npm install
		2. npm run dev
			-> Frontend: http://localhost:3000
		
Variables de Configuración (Ejecucion Local)
	*	Backend-Service(.Net8) - appsettings.json
		1. Cambiar el valor de la key "DefaultConnection" por "Data Source=app.db"
		