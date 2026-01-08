import { crearPDF } from "./crearPDF.js";

const pdfBuffer = await crearPDF();
console.log(pdfBuffer); // <Buffer ...>