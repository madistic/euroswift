"use client";

import * as XLSX from "xlsx";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { Download, FileSpreadsheet } from "lucide-react";

export interface ReportRow {
  [key: string]: string | number;
}

export function ReportsClient({
  inventoryRows,
  salesRows,
  operationalRows,
  purchaseRows,
  isAdmin,
}: {
  inventoryRows: ReportRow[];
  salesRows: ReportRow[];
  operationalRows: ReportRow[];
  purchaseRows: ReportRow[];
  isAdmin: boolean;
}) {
  function exportExcel(title: string, rows: ReportRow[]) {
    const ws = XLSX.utils.json_to_sheet(rows);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, title.slice(0, 30));
    XLSX.writeFile(wb, `euroswift-${title.toLowerCase().replace(/\s+/g, "-")}.xlsx`);
  }

  function exportPDF(title: string, rows: ReportRow[]) {
    if (rows.length === 0) return;
    const doc = new jsPDF();
    doc.setFontSize(14);
    doc.text(`EUROSWIFT – ${title}`, 14, 16);
    const headers = [Object.keys(rows[0])];
    const body = rows.map((r) => Object.values(r).map(String));
    autoTable(doc, {
      startY: 24,
      head: headers,
      body,
    });
    doc.save(`euroswift-${title.toLowerCase().replace(/\s+/g, "-")}.pdf`);
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#101F38]">
          Reports &amp; Analytics
        </h1>
        <p className="text-sm text-slate-500">
          Export real-time Inventory, Operational, Sales, and Purchase reports
          to Excel or PDF.
        </p>
      </div>

      <ReportSection
        title="Inventory Stock Report"
        rows={inventoryRows}
        onExcel={() => exportExcel("Inventory Report", inventoryRows)}
        onPdf={() => exportPDF("Inventory Report", inventoryRows)}
      />

      {isAdmin && (
        <>
          <ReportSection
            title="Battery Sales Report"
            rows={salesRows}
            onExcel={() => exportExcel("Battery Sales Report", salesRows)}
            onPdf={() => exportPDF("Battery Sales Report", salesRows)}
          />
          <ReportSection
            title="Operational Services Report"
            rows={operationalRows}
            onExcel={() => exportExcel("Operational Report", operationalRows)}
            onPdf={() => exportPDF("Operational Report", operationalRows)}
          />
          <ReportSection
            title="Purchase Report"
            rows={purchaseRows}
            onExcel={() => exportExcel("Purchase Report", purchaseRows)}
            onPdf={() => exportPDF("Purchase Report", purchaseRows)}
          />
        </>
      )}
    </div>
  );
}

function ReportSection({
  title,
  rows,
  onExcel,
  onPdf,
}: {
  title: string;
  rows: ReportRow[];
  onExcel: () => void;
  onPdf: () => void;
}) {
  const columns = rows.length > 0 ? Object.keys(rows[0]) : [];

  return (
    <div className="rounded-lg border border-slate-200 bg-white overflow-hidden">
      <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-bold text-sm text-[#101F38]">{title}</h2>
        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={rows.length === 0}
            onClick={onExcel}
            className="inline-flex items-center gap-1.5 rounded border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-[#101F38] hover:bg-slate-50 disabled:opacity-50 cursor-pointer"
          >
            <FileSpreadsheet className="h-3.5 w-3.5 text-emerald-600" />
            Export Excel
          </button>
          <button
            type="button"
            disabled={rows.length === 0}
            onClick={onPdf}
            className="inline-flex items-center gap-1.5 rounded border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-[#101F38] hover:bg-slate-50 disabled:opacity-50 cursor-pointer"
          >
            <Download className="h-3.5 w-3.5 text-[#1479D1]" />
            Export PDF
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        {rows.length === 0 ? (
          <div className="p-6 text-center text-xs text-slate-500">
            No records available for this report.
          </div>
        ) : (
          <table className="min-w-full divide-y divide-slate-200 text-xs">
            <thead className="bg-slate-50 text-left font-semibold uppercase text-slate-600">
              <tr>
                {columns.map((col) => (
                  <th key={col} className="px-4 py-2.5">
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {rows.slice(0, 25).map((row, idx) => (
                <tr key={idx}>
                  {columns.map((col) => (
                    <td key={col} className="px-4 py-2">
                      {row[col]}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
