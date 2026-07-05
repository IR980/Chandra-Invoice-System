import autoTable from "jspdf-autotable";

const drawCustomer = (pdf, customer, startY = 60) => {
  autoTable(pdf, {
    startY,

    theme: "grid",

    head: [
      [
        {
          content: "CUSTOMER DETAILS",
          colSpan: 2,
          styles: {
            fillColor: [36, 63, 111],
            textColor: [255, 255, 255],
            fontStyle: "bold",
            halign: "center",
            fontSize: 12,
          },
        },
      ],
    ],

    body: [
      ["Party Name", customer?.customerName || "N/A"],
      ["Address", customer?.address || "N/A"],
      ["Phone No.", customer?.phone || "N/A"],
      ["Email", customer?.email || "N/A"],
    ],

    styles: {
      fontSize: 10,
      cellPadding: 2,
      lineColor: [0, 0, 0],
      lineWidth: 0.3,
      valign: "middle",
      textColor: [0, 0, 0],
    },

    headStyles: {
      fillColor: [22, 163, 74],
      textColor: [255, 255, 255],
      fontStyle: "bold",
      halign: "center",
    },

    alternateRowStyles: {
      fillColor: [248, 250, 252],
    },

    columnStyles: {
      0: {
        cellWidth: 45,
        fontStyle: "bold",
      },
      1: {
        cellWidth: 145,
      },
    },

    margin: {
      left: 10,
      right: 10,
    },
  });

  return pdf.lastAutoTable.finalY + 4;
};

export default drawCustomer;