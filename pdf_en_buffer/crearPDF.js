import PDFDocument from "pdfkit";

/**
 * Genera un PDF en memoria y devuelve un Buffer
 * @returns {Promise<Buffer>}
 */
export function crearPDF() {
    return new Promise((resolve, reject) => {
        try {
            const doc = new PDFDocument({
                size: "A4",
                margin: 40,
            });

            const buffers = [];

            doc.on("data", buffers.push.bind(buffers));
            doc.on("end", () => {
                const pdfBuffer = Buffer.concat(buffers);
                resolve(pdfBuffer);
            });

            // ===== CONTENIDO DEL PDF =====
            doc.fontSize(20).text("Documento de prueba", { align: "center" });
            doc.moveDown();

            doc.fontSize(12).text("Este PDF fue generado en memoria.");
            doc.text("No se guarda físicamente en el proyecto.");
            doc.moveDown();

            doc.text(`Fecha: ${new Date().toLocaleString()}`);
            doc.text("Autor: Intexa");

            // =============================

            doc.end();
        } catch (err) {
            reject(err);
        }
    });
}
