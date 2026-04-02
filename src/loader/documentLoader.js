import fs from "fs";
import { createRequire } from "module";

const require = createRequire(import.meta.url);
const pdfLib = require("pdf-parse");

// pdf-parse v2 exports a PDFParse class; older versions export a function.
// Support: function(buffer) -> {text}, { parse(buffer) }, default export, or PDFParse class with getText().
async function parseBuffer(buffer) {
  // direct function export (older versions)
  if (typeof pdfLib === "function") {
    const res = await pdfLib(buffer);
    return res && res.text ? res.text : String(res || "");
  }

  // named parse function
  if (pdfLib && typeof pdfLib.parse === "function") {
    const res = await pdfLib.parse(buffer);
    return res && res.text ? res.text : String(res || "");
  }

  // default export wrapping
  if (pdfLib && pdfLib.default) {
    const def = pdfLib.default;
    if (typeof def === "function") {
      const res = await def(buffer);
      return res && res.text ? res.text : String(res || "");
    }
    if (def && typeof def.parse === "function") {
      const res = await def.parse(buffer);
      return res && res.text ? res.text : String(res || "");
    }
    if (def && typeof def.PDFParse === "function") {
      const parser = new def.PDFParse({ data: buffer });
      const textRes = await parser.getText();
      return textRes && textRes.text ? textRes.text : "";
    }
  }

  // pdf-parse v2: class PDFParse exported on the module
  if (pdfLib && typeof pdfLib.PDFParse === "function") {
    const parser = new pdfLib.PDFParse({ data: buffer });
    const textRes = await parser.getText();
    return textRes && textRes.text ? textRes.text : "";
  }

  throw new Error(
    "Could not load pdf-parse parser function or PDFParse class. Ensure 'pdf-parse' is installed and compatible."
  );
}

export async function loadPDF(filePath) {
  const dataBuffer = fs.readFileSync(filePath);
  const text = await parseBuffer(dataBuffer);
  return text || "";
}