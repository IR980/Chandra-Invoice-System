import { QRCodeCanvas } from "qrcode.react";

function PaymentQRCode({
  upiId,
  companyName,
}) {
  const upiUrl = `upi://pay?pa=${upiId}&pn=${encodeURIComponent(
    companyName
  )}`;

  return (
    <div className="text-center">
      <QRCodeCanvas
        value={upiUrl}
        size={180}
      />

      <p className="mt-3 font-medium">
        Scan & Pay
      </p>

      <p className="text-sm text-gray-500">
        {upiId}
      </p>
    </div>
  );
}

export default PaymentQRCode;