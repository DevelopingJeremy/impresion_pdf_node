# Impresion por medio de Node.js

## Como utilizarlo

En la carpeta de [pdf_en_buffer/](/pdf_en_buffer/) se encuentra como [crear un PDF](/pdf_en_buffer/crearPDF.js) en el buffer, el cual es un archivo que nunca se guarda en el almacenamiento del usuario, si no que se guarda en el almacenamiento del equipo, el cual luego vaciamos para no tener PDFs basura.

Librerias utilizadas
- [pdf-to-printer (Impresion de PDFs)](https://github.com/artiebits/pdf-to-printer)
- [pdfkit (Creacion de PDFs)](https://pdfkit.org/)

De igual manera en [buscarImpresoras.js](utils/buscarImpresoras.js) se encuentra un archivo el cual encuentra todos los medios de impresion disponible junto al medio predeterminado para obtener una mayor facilidad de configuracion.

Verificar informacion en los repositorios oficiales para saber como utilizarlos de mejor manera

## NOTA: Esto funciona para impresoras conectadas a los dispositivos que ejecutan el script

Instalar dependencias y posteriormente ejecutar los archivos

```bash
npm install

npm run imprimir # Imprime todo
npm run buscar # Busca impresoras (Salida en consola)
```