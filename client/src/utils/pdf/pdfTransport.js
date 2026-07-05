import autoTable from "jspdf-autotable";

const drawTransport = (pdf, invoice, startY = 120) => {
  autoTable(pdf, {
    startY,

    theme: "grid",

    // ==========================
    // HEADER (COLSPAN 4)
    // ==========================
    head: [
      [
        {
          content: "TRANSPORT DETAILS",
          colSpan: 4,
          styles: {
            fillColor: [36, 63, 111], // Blue
            textColor: [255, 255, 255],
            fontStyle: "bold",
            fontSize: 12,
            halign: "center",
            valign: "middle",
          },
        },
      ],
    ],

    // ==========================
    // BODY
    // ==========================
    body: [
      [
        "Driver Name",
        invoice?.driverName || "N/A",
        "Driver Mobile",
        invoice?.driverMobile || "N/A",
      ],

      [
        "From",
        invoice?.fromAddress || "N/A",
        "To",
        invoice?.toAddress || "N/A",
      ],

      [
        "Vehicle No.",
        invoice?.vehicleNumber || "N/A",
        "Dispatch Date",
        invoice?.dispatchDate ? invoice.dispatchDate.slice(0, 10) : "N/A",
      ],

      [
        "Transport Company",
        invoice?.transportName || "Self",
        "Delivery Date",
        invoice?.deliveryDate ? invoice.deliveryDate.slice(0, 10) : "N/A",
      ],

    ],

    // ==========================
    // TABLE STYLES
    // ==========================
    styles: {
      fontSize: 10,
      cellPadding: 2,
      lineColor: [0, 0, 0],
      lineWidth: 0.3,
      valign: "middle",
      textColor: [0, 0, 0],
    },

    // ==========================
    // HEADER STYLE
    // ==========================
    headStyles: {
      fillColor: [37, 99, 235],
      textColor: [255, 255, 255],
      fontStyle: "bold",
      halign: "center",
      valign: "middle",
    },

    // ==========================
    // ALTERNATE ROWS
    // ==========================
    alternateRowStyles: {
      fillColor: [248, 250, 252],
    },

    // ==========================
    // COLUMN STYLES
    // ==========================
    columnStyles: {
      // Left Label
      0: {
        cellWidth: 40,
        fontStyle: "bold",
        fillColor: [239, 246, 255],
      },

      // Left Value
      1: {
        cellWidth: 55,
      },

      // Right Label
      2: {
        cellWidth: 40,
        fontStyle: "bold",
        fillColor: [239, 246, 255],
      },

      // Right Value
      3: {
        cellWidth: 55,
      },
    },

    // ==========================
    // REMARKS ROW COLSPAN
    // ==========================
    didParseCell: function (data) {
      // Last row (Remarks)
      if (data.section === "body" && data.row.index === 5) {
        if (data.column.index === 1) {
          data.cell.colSpan = 3;
        }

        if (data.column.index === 2 || data.column.index === 3) {
          data.cell.text = "";
        }
      }
    },

    margin: {
      left: 10,
      right: 10,
    },
  });

  return pdf.lastAutoTable.finalY + 3;
};

export default drawTransport;
