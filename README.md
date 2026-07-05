# 🧾 Chandra Invoice Generator System

A modern, full-stack Invoice Management System built with the MERN Stack for **Chandra Enterprises**. The application enables businesses to manage customers, generate GST-compliant invoices, record payments, send invoices via email, monitor analytics, and maintain professional business records through a responsive admin dashboard.

---

# 📌 Project Overview

The Chandra Invoice Generator System is designed to simplify invoice creation and business operations.

It provides:

- Customer Management
- Invoice Generation
- GST Calculation
- Payment Tracking
- Email Invoice
- PDF Invoice Download
- Dashboard Analytics
- Notification System
- Company Settings
- Role-based Authentication

---

# 🚀 Live Features

## 🔐 Authentication

- JWT Authentication
- Login
- Register
- Protected Routes
- Role-Based Access (Admin / Staff)
- Secure Password Hashing

---

## 🏢 Company Settings

- Company Logo Upload
- Company Name
- GST Number
- PAN Number
- Address
- Phone Number
- Email
- UPI ID
- Signature Upload

---

## 👥 Customer Management

- Add Customer
- Edit Customer
- Delete Customer
- Search Customer
- Customer Details
- GST Number
- Phone
- Address

---

## 📄 Invoice Management

- Create Invoice
- Edit Invoice
- Delete Invoice
- Invoice Preview
- Invoice History
- Invoice Search
- Pagination
- Invoice Filters

---

## 🚚 Transport Details

- Driver Name
- Driver Mobile
- Vehicle Number
- Transport Company
- From Address
- To Address
- Dispatch Date
- Delivery Date
- LR Number
- E-Way Bill Number
- Remarks

---

## 🍌 Product Management

Invoice Product Table supports:

- Product Name
- Caret
- Weight
- Rate/Kg
- Amount

Automatic Calculation

- Subtotal
- CGST
- SGST
- IGST
- Discount
- Transport Charges
- Loading Charges
- Other Charges
- Grand Total

---

## 💳 Payment Management

- Record Payment
- Payment History
- Edit Payment
- Delete Payment
- Payment Status

Supported Payment Modes

- Cash
- UPI
- Bank Transfer
- Cheque

Automatic Payment Status

- Paid
- Partial
- Unpaid

---

## 📧 Email Invoice

Send Invoice directly to customer email.

Includes

- Company Details
- Customer Details
- Invoice Information
- Professional Email Template

SMTP powered using

- Nodemailer
- Gmail App Password

---

## 📥 PDF Invoice

Professional PDF Generation

Includes

- Company Logo
- Customer Details
- Product Table
- GST Summary
- QR Code
- UPI Payment
- Amount in Words
- Authorized Signature

---

## 📊 Dashboard

Dashboard contains

- Total Revenue
- Today's Collection
- Total Customers
- Total Invoices
- Pending Amount
- Paid Amount
- Dashboard Analytics

---

## 🔔 Notification System

Real-time Notification Module

Notifications for

- Customer Created
- Invoice Created
- Payment Received
- Email Sent

Features

- Notification Badge
- Mark as Read
- Mark All as Read
- Notification Dropdown

---

## 🎨 Professional UI

Modern Admin Dashboard

Features

- Responsive Layout
- Professional Sidebar
- Top Navigation
- Notification Dropdown
- User Profile Dropdown
- Dashboard Cards
- Search
- Pagination
- Filters

---

# 🛠 Tech Stack

## Frontend

- React.js
- Vite
- Tailwind CSS
- React Router
- Axios
- React Hot Toast
- React Icons
- QRCode React
- jsPDF
- html2canvas
- html2pdf.js

---

## Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcryptjs
- Multer
- Cloudinary
- Nodemailer

---

## Database

MongoDB Atlas

Collections

- Users
- Customers
- Company
- Invoices
- Payments
- Notifications

---

# 📂 Project Structure

```
Chandra-Invoice-System
│
├── client
│   ├── src
│   │   ├── components
│   │   ├── context
│   │   ├── layouts
│   │   ├── pages
│   │   ├── services
│   │   └── assets
│
├── server
│   ├── config
│   ├── controllers
│   ├── middleware
│   ├── models
│   ├── routes
│   ├── utils
│   └── uploads
│
└── README.md
```

---

# ⚙ Installation

## Clone Repository

```bash
git clone https://github.com/yourusername/chandra-invoice-generator.git
```

---

## Install Client

```bash
cd client
npm install
```

---

## Install Server

```bash
cd server
npm install
```

---

## Environment Variables

Create `.env`

```env
PORT=5000

MONGO_URI=your_mongodb_uri

JWT_SECRET=your_secret

CLOUDINARY_CLOUD_NAME=

CLOUDINARY_API_KEY=

CLOUDINARY_API_SECRET=

EMAIL_USER=

EMAIL_PASS=
```

---

## Run Backend

```bash
npm run server
```

---

## Run Frontend

```bash
npm run dev
```

---

# 📷 Screenshots

Add screenshots here

- Login
- Dashboard
- Customer
- Invoice
- Invoice Preview
- Payment History
- Notifications
- Company Settings

---

# 📌 Future Enhancements

- Analytics Dashboard Charts
- Reports Module
- Customer Ledger
- Inventory Management
- Expense Management
- GST Reports
- Dark Mode
- Mobile Responsive Sidebar
- Socket.IO Notifications
- Backup & Restore
- User Permissions
- AI Business Insights

---

# 📚 Learning Outcomes

This project demonstrates practical implementation of

- MERN Stack Development
- REST APIs
- JWT Authentication
- MongoDB Relationships
- Cloudinary Integration
- Nodemailer Integration
- PDF Generation
- QR Code Generation
- Dashboard Design
- CRUD Operations
- State Management
- Responsive UI
- Business Workflow Automation

---

# 👨‍💻 Author

**Irshad Alam**

B.Tech CSE (AI & ML)

Noida Institute of Engineering and Technology

---

# ⭐ If you like this project

Give this repository a ⭐ on GitHub.
