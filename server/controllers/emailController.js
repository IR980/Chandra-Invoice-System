import Invoice from "../models/Invoice.js";
import transporter from "../config/mailConfig.js";
import createNotification from "../utils/createNotification.js";

export const sendInvoiceEmail = async (req, res) => {
  try {
    const { id } = req.params;

    const invoice = await Invoice.findById(id).populate("customer");

    if (!invoice) {
      return res.status(404).json({
        success: false,
        message: "Invoice not found",
      });
    }

    if (!invoice.customer?.email) {
      return res.status(400).json({
        success: false,
        message: "Customer email not found",
      });
    }

    await transporter.sendMail({
      from: process.env.EMAIL_USER,

      to: invoice.customer.email,

      subject: `Invoice ${invoice.invoiceNumber}`,

      html: `
      <h2>Chandra Enterprises</h2>

      <p>
        Dear ${invoice.customer.customerName},
      </p>

      <p>
        Please find your invoice attached.
      </p>
      `,

      attachments: [
        {
          filename: req.file.originalname,
          path: req.file.path,
        },
      ],
    });

    // Notification bell
    await createNotification("Invoice sent",`Invoice ${invoice.invoiceNumber} emailed`,"email");

    res.status(200).json({
      success: true,
      message: "Email sent successfully",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// // await transporter.sendMail({
//       from: process.env.EMAIL_USER,

//       to: invoice.customer.email,

//       subject: `Invoice ${invoice.invoiceNumber} from Chandra Enterprises`,

//       html: `
//         <h2>Chandra Enterprises</h2>

//         <p>Dear ${invoice.customer.customerName},</p>

//         <p>
//           Your invoice has been generated successfully.
//         </p>

//         <p>
//           <strong>Invoice Number:</strong>
//           ${invoice.invoiceNumber}
//         </p>

//         <p>
//           <strong>Total Amount:</strong>
//           ₹${invoice.grandTotal}
//         </p>

//         <p>
//           Thank you for your business.
//         </p>

//         <br>

//         <p>
//           Regards,<br>
//           Chandra Enterprises
//         </p>
//       `,
//     });

//     res.status(200).json({
//       success: true,
//       message: "Email sent successfully",
//     });
//   } catch (error) {
//     console.error(error);

//     res.status(500).json({
//       success: false,
//       message: error.message,
//     });
//   }
