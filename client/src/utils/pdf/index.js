// ============================================
// PDF Generator
// ============================================

export { default as generateInvoicePDF } from "./pdfGenerator";

// ============================================
// PDF Sections
// ============================================

export { default as drawHeader } from "./pdfHeader";
export { default as drawCustomer } from "./pdfCustomer";
export { default as drawTransport } from "./pdfTransport";
export { default as drawProducts } from "./pdfProducts";
export { default as drawSummary } from "./pdfSummary";
export { default as drawFooter } from "./pdfFooter";

// ============================================
// PDF Helpers
// ============================================

export {
  formatAmount,
  formatDate,
  amountInWords,
  loadImageAsBase64,
  drawSectionTitle,
  drawLabelValue,
  drawDivider,
  drawBox,
  drawHeaderBar,
  drawStatusBadge,
  checkPageBreak,
  centerText,
  leftText,
  rightText,
} from "./pdfHelpers";

// ============================================
// PDF Constants
// ============================================

export {
  PAGE,
  COLORS,
  FONT,
  TABLE,
  BOX,
  SPACE,
  TERMS,
  STATUS,
} from "./pdfConstants";