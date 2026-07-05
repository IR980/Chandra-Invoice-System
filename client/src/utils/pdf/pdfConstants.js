// ========================================
// PDF CONSTANTS
// ========================================

// Page Settings
export const PAGE = {
  WIDTH: 210, // A4 Width (mm)
  HEIGHT: 297, // A4 Height (mm)
  MARGIN: 10,
};

// ========================================
// COLORS
// ========================================

export const COLORS = {
  PRIMARY: [22, 163, 74], // Green
  SECONDARY: [30, 64, 175], // Blue
  DANGER: [220, 38, 38], // Red

  BLACK: [0, 0, 0],
  WHITE: [255, 255, 255],

  LIGHT_GRAY: [245, 245, 245],
  BORDER: [180, 180, 180],
};

// ========================================
// FONTS
// ========================================

export const FONT = {
  FAMILY: "helvetica",

  TITLE: 20,
  HEADING: 13,
  NORMAL: 11,
  SMALL: 9,
  TINY: 8,
};

// ========================================
// TABLE STYLES
// ========================================

export const TABLE = {
  HEADER_HEIGHT: 10,
  ROW_HEIGHT: 8,

  BORDER_WIDTH: 0.3,

  HEADER_FILL: COLORS.PRIMARY,
  HEADER_TEXT: COLORS.WHITE,

  BODY_FILL: COLORS.WHITE,

  LINE_COLOR: COLORS.BLACK,
};

// ========================================
// BOX DIMENSIONS
// ========================================

export const BOX = {
  SUMMARY_WIDTH: 68,
  SUMMARY_HEIGHT: 75,

  QR_SIZE: 28,

  SIGNATURE_WIDTH: 40,
};

// ========================================
// SPACING
// ========================================

export const SPACE = {
  XS: 3,
  SM: 5,
  MD: 10,
  LG: 15,
  XL: 20,
  XXL: 30,
};

// ========================================
// DEFAULT TERMS
// ========================================

export const TERMS = [
  "Goods once sold will not be taken back.",
  "Payment due within 7 days.",
  "Transportation risk belongs to buyer.",
];

// ========================================
// PAYMENT STATUS COLORS
// ========================================

export const STATUS = {
  Paid: COLORS.PRIMARY,
  Partial: [255, 140, 0],
  Unpaid: COLORS.DANGER,
};
