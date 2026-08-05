import { useEffect, useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";

import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url
).toString();

export default function PDFViewer({ document }) {
  const [numPages, setNumPages] = useState(0);
  const [pageNumber, setPageNumber] = useState(1);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    setPageNumber(1);
  }, [document]);

  if (!document) {
    return (
      <div className="flex items-center justify-center h-full bg-slate-950 text-slate-400">
        Select a PDF to preview
      </div>
    );
  }

  const pdfUrl = `http://127.0.0.1:8001/uploads/${encodeURIComponent(
    document
  )}`;

  return (
    <div className="h-full flex flex-col bg-slate-950 border-l border-slate-800">

      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-slate-800">
        <button
          onClick={() => setPageNumber((p) => Math.max(1, p - 1))}
          className="px-3 py-2 rounded bg-slate-700 hover:bg-slate-600"
        >
          ◀
        </button>

        <div className="text-center">
          <div className="font-semibold text-sm break-all">
            {document}
          </div>
          <div>
            Page {pageNumber} / {numPages}
          </div>
        </div>

        <button
          onClick={() =>
            setPageNumber((p) => Math.min(numPages || 1, p + 1))
          }
          className="px-3 py-2 rounded bg-slate-700 hover:bg-slate-600"
        >
          ▶
        </button>
      </div>

      {/* Zoom */}
      <div className="flex justify-center gap-4 py-3 border-b border-slate-800">
        <button
          onClick={() => setScale((s) => Math.max(0.5, s - 0.1))}
          className="bg-slate-700 px-3 py-2 rounded"
        >
          −
        </button>

        <span>{Math.round(scale * 100)}%</span>

        <button
          onClick={() => setScale((s) => Math.min(3, s + 0.1))}
          className="bg-slate-700 px-3 py-2 rounded"
        >
          +
        </button>
      </div>

      {/* PDF */}
      <div className="flex-1 overflow-auto flex justify-center p-4">
        <Document
          file={{ url: pdfUrl }}
          loading={<div className="text-white">Loading PDF...</div>}

          onLoadSuccess={(pdf) => {
            console.log("✅ Loaded PDF");
            console.log(pdf);
            setNumPages(pdf.numPages);
          }}

          onLoadError={(err) => {
            console.error("❌ PDF Load Error");
            console.error(err);
          }}

          onSourceError={(err) => {
            console.error("❌ Source Error");
            console.error(err);
          }}

          error={(error) => (
            <div className="text-red-500 p-4">
              <h2>Failed to load PDF</h2>
              <pre>{String(error)}</pre>
            </div>
          )}
        >
          <Page
            pageNumber={pageNumber}
            scale={scale}
            onLoadError={(err) => {
              console.error("❌ Page Error");
              console.error(err);
            }}
          />
        </Document>
      </div>
    </div>
  );
}