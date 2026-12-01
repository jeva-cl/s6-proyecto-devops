Proyecto DevOps - Catálogo de documentos

1. Descripción general

Este proyecto implementa una aplicación web sencilla compuesta por un frontend desarrollado con HTML y JavaScript, y una API desarrollada con Python y Flask.

La solución utiliza Docker Compose para ejecutar ambos servicios mediante contenedores independientes, conectados a través de una red interna. Además, incorpora pruebas automatizadas y un workflow de integración continua con GitHub Actions.

2. Requisitos previos

Para ejecutar el proyecto se necesita:

Docker Desktop instalado y con su motor en funcionamiento.

Docker Compose.

Git para clonar el repositorio.

3. Instalación

Clonar el repositorio:

git clone https://github.com/jeva-cl/s6-proyecto-devops.git

Ingresar a la carpeta del proyecto:

cd s6-proyecto-devops

4. Configuración

La configuración de los servicios se encuentra definida principalmente en el archivo compose.yaml, donde se establecen las imágenes, puertos, red interna y verificaciones de estado.

El archivo .env.example contiene variables de referencia (APP_ENV y API_PORT) para futuras configuraciones. Actualmente, estas variables no son utilizadas directamente por los servicios, por lo que no es necesario crear un archivo .env para ejecutar el proyecto.

5. Ejecución

Para construir las imágenes e iniciar los servicios en segundo plano:

docker compose up -d --build

El frontend estará disponible en:

http://localhost:8080

La API funciona internamente en el puerto 5000 y es accesible desde el frontend mediante la red interna de Docker Compose.

6. Verificación

Consultar el estado de los contenedores:

docker compose ps

Ambos servicios deben presentar el estado healthy.

También se puede consultar el funcionamiento de los servicios mediante:

docker compose logs

En el navegador, la interfaz debe mostrar el catálogo de documentos y el mensaje «Servicio disponible».

7. Pruebas automatizadas

Las pruebas de la API se encuentran en api/tests/test_app.py.

Para ejecutarlas localmente se necesita Python 3.12 o compatible con las dependencias del proyecto.

Instalar las dependencias:

pip install -r api/src/requirements.txt

Configurar la ruta de la API en PowerShell:

$env:PYTHONPATH="api/src"

Ejecutar las pruebas:

pytest -v api/tests

El resultado esperado es la aprobación de las pruebas correspondientes a los endpoints /health y /api/documentos.

8. Integración continua

El proyecto incorpora un workflow de GitHub Actions ubicado en .github/workflows/ci-pipeline.yml.

Este proceso se ejecuta al realizar cambios mediante push o pull_request hacia la rama main.

El workflow contempla:

Obtención del código del repositorio.

Configuración de Python.

Instalación de dependencias.

Ejecución de pruebas automatizadas.

Validación de la configuración de Docker Compose.

Construcción de las imágenes de los servicios.

Simulación del despliegue.

9. Seguridad y protección de información

Se incorporó el archivo .gitignore para excluir archivos que no deben formar parte del repositorio, entre ellos:

Archivos .env, que podrían contener credenciales o configuraciones privadas.

Archivos temporales de Python.

Directorios de entornos virtuales.

Archivos propios del sistema operativo.

Por otra parte, .env.example permite documentar variables de configuración de referencia sin almacenar contraseñas ni datos sensibles.

Estas medidas ayudan a reducir el riesgo de publicar información privada accidentalmente.

10. Resultados y posibles mejoras

La implementación permitió ejecutar correctamente una aplicación compuesta por un frontend y una API mediante Docker Compose. Se comprobó la comunicación entre ambos servicios a través de la red interna, la disponibilidad de los endpoints y el funcionamiento de los healthchecks.

Durante las pruebas se detectó un problema en la configuración del healthcheck del frontend, que impedía identificar correctamente el estado del servicio. Este inconveniente se resolvió ajustando la dirección utilizada en la comprobación, logrando que ambos contenedores alcanzaran el estado healthy.

Además, el workflow de GitHub Actions permitió ejecutar pruebas automatizadas, validar la configuración de Docker Compose y construir las imágenes. Durante su primera ejecución se detectó un error debido a que el Dockerfile de la API estaba vacío, el cual fue corregido y posteriormente verificado mediante una ejecución satisfactoria.

Como posibles mejoras futuras se propone:

Incorporar una base de datos para almacenar información persistente.

Utilizar un servidor WSGI de producción para ejecutar la API Flask.

Ampliar las pruebas automatizadas para cubrir más escenarios.

Incorporar análisis de vulnerabilidades de las imágenes Docker.

Automatizar un despliegue en un entorno de producción.

Estas mejoras permitirían aumentar la seguridad, confiabilidad y capacidad de mantenimiento de la solución.