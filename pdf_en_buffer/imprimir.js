import pkg from "pdf-to-printer";
import fs from "fs";
import os from "os";
import path from "path";
import { crearPDF } from "./crearPDF.js";

const { print } = pkg;

// ===== 1. Crear PDF en memoria =====
const pdfBuffer = await crearPDF();

// ===== 2. Guardar PDF temporal =====
const tempPath = path.join(
  os.tmpdir(),
  `prueba-${Date.now()}.pdf`
);

fs.writeFileSync(tempPath, pdfBuffer);

// ===== 3. Imprimir =====
await print(tempPath);

// ===== 4. Eliminar PDF =====
fs.unlinkSync(tempPath);