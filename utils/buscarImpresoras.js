import pkg from "pdf-to-printer";
const { getPrinters, getDefaultPrinter } = pkg;

// List available printers
const printers = await getPrinters();
console.log(printers);

// Get default printer
const defaultPrinter = await getDefaultPrinter();
console.log(defaultPrinter?.name);