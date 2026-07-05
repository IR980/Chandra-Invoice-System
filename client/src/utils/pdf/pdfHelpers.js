import { toWords } from "number-to-words";
import { COLORS, FONT } from "./pdfConstants";

/* ======================================================
   FORMATTERS
====================================================== */

export const formatAmount = (value) => {
  return `Rs ${Number(value || 0).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
};

export const formatDate = (date) => {
  if (!date) return "-";

  return new Date(date).toLocaleDateString("en-IN");
};

export const amountInWords = (amount = 0) => {
  return (
    toWords(Math.round(Number(amount))).replace(/\b\w/g, (c) =>
      c.toUpperCase(),
    ) + " Rupees Only"
  );
};

/* ======================================================
   IMAGE
====================================================== */

export const loadImageAsBase64 = async (url) => {
  try {
    const response = await fetch(url);

    const blob = await response.blob();

    return await new Promise((resolve) => {
      const reader = new FileReader();

      reader.onloadend = () => resolve(reader.result);

      reader.readAsDataURL(blob);
    });
  } catch (err) {
    console.error(err);

    return null;
  }
};

/* ======================================================
   DRAW BOXES
====================================================== */

export const drawBox = (pdf, x, y, width, height, color = COLORS.BORDER) => {
  pdf.setDrawColor(...color);

  pdf.setLineWidth(0.4);

  pdf.rect(x, y, width, height);
};

export const drawFilledRect = (
  pdf,
  x,
  y,
  width,
  height,
  color = COLORS.PRIMARY,
) => {
  pdf.setFillColor(...color);

  pdf.rect(x, y, width, height, "F");
};

export const drawBorderRect = (
  pdf,
  x,
  y,
  width,
  height,
  color = COLORS.BORDER,
) => {
  pdf.setDrawColor(...color);

  pdf.setLineWidth(0.5);

  pdf.rect(x, y, width, height);
};

/* ======================================================
   SECTION HEADER
====================================================== */

export const drawHeaderBar = (
  pdf,
  title,
  x,
  y,
  width,
  color = COLORS.PRIMARY,
) => {
  pdf.setFillColor(...color);

  pdf.roundedRect(x, y, width, 8, 2, 2, "F");

  pdf.setTextColor(...COLORS.WHITE);

  pdf.setFont(FONT.FAMILY, "bold");

  pdf.setFontSize(11);

  pdf.text(title, x + width / 2, y + 5.5, {
    align: "center",
  });

  pdf.setTextColor(...COLORS.BLACK);
};

export const drawSectionTitle = (pdf, title, y, color = COLORS.PRIMARY) => {
  drawHeaderBar(pdf, title, 10, y - 5, 190, color);
};

/* ======================================================
   TEXT HELPERS
====================================================== */

export const drawLabelValue = (pdf, label, value, labelX, y, valueX) => {
  pdf.setFont(FONT.FAMILY, "bold");

  pdf.text(label, labelX, y);

  pdf.setFont(FONT.FAMILY, "normal");

  pdf.text(String(value ?? "-"), valueX, y);
};

export const drawAmount = (pdf, label, value, x, y, width = 60) => {
  pdf.setFont(FONT.FAMILY, "bold");

  pdf.text(label, x, y);

  pdf.setFont(FONT.FAMILY, "normal");

  pdf.text(formatAmount(value), x + width, y, {
    align: "right",
  });
};

export const centerText = (pdf, text, y, size = 12) => {
  pdf.setFontSize(size);

  pdf.text(text, 105, y, {
    align: "center",
  });
};

export const leftText = (pdf, text, x, y, size = 10) => {
  pdf.setFontSize(size);

  pdf.text(text, x, y);
};

export const rightText = (pdf, text, x, y, size = 10) => {
  pdf.setFontSize(size);

  pdf.text(text, x, y, {
    align: "right",
  });
};

/* ======================================================
   DIVIDER
====================================================== */

export const drawDivider = (pdf, y, color = COLORS.BORDER) => {
  pdf.setDrawColor(...color);

  pdf.setLineWidth(0.3);

  pdf.line(10, y, 200, y);
};

/* ======================================================
   STATUS BADGE
====================================================== */

export const drawStatusBadge = (pdf, status, x = 10, y = 10) => {
  let color = COLORS.DANGER;

  if (status === "Paid") color = COLORS.SUCCESS;

  if (status === "Partial") color = COLORS.WARNING;

  pdf.setTextColor(...color);

  pdf.setFont(FONT.FAMILY, "bold");

  pdf.setFontSize(10);

  pdf.text(`STATUS : ${status}`, x, y);

  pdf.setTextColor(...COLORS.BLACK);
};

/* ======================================================
   PAGE BREAK
====================================================== */

export const checkPageBreak = (pdf, currentY, requiredHeight = 25) => {
  const pageHeight = pdf.internal.pageSize.getHeight();

  if (currentY + requiredHeight > pageHeight - 15) {
    pdf.addPage();

    return 20;
  }

  return currentY;
};
