
import PDFDocument from 'pdfkit';
import Order from '../models/orderModel.js';
import fs from 'fs';
import path from 'path';


const generateInvoice = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate('user', 'name email')
      .populate('orderItems.product', 'category');

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }
    if (!order.user || !order.shippingAddress) {
      return res.status(400).json({ message: 'User or shipping address not found in order' });
    }

    const doc = new PDFDocument({ margin: 50 });
    const buffers = [];
    doc.on('data', buffers.push.bind(buffers));
    doc.on('end', () => {
      const pdfData = Buffer.concat(buffers);
      res.writeHead(200, {
        'Content-Type': 'application/pdf',
        'Content-Length': pdfData.length,
      });
      res.end(pdfData);
    });

    const logoPath = path.resolve('logo.png');
    if (fs.existsSync(logoPath)) {
      doc.image(logoPath, 50, 45, { width: 50 });
    }

    // Seller Info
    doc.fontSize(10).text('Globit', 200, 65, { align: 'right' });
    doc.text('House no CN 63 G block Phase 1 Qutub vihar', 200, 80, { align: 'right' });
    doc.text('Goyla dairy South west delhi, 110071', 200, 95, { align: 'right' });
    doc.text('Mobile: +91 88601 57932', 200, 110, { align: 'right' });

    // Invoice Title
    doc.fontSize(20).text('INVOICE', 50, 160);

    // Invoice Number and Date
    const invoiceNumber = `INV-${new Date(order.createdAt).toISOString().slice(0, 10).replace(/-/g, '')}-${order._id.toString().slice(-4).toUpperCase()}`;
    doc.fontSize(10).text(`Invoice No: ${invoiceNumber}`, 50, 190);
    doc.text(`Order ID: ${order._id}`, 50, 205);
    doc.text(`Date of Issue: ${new Date(order.createdAt).toLocaleDateString()}`, 50, 220);
    doc.text(`Time of Issue: ${new Date(order.createdAt).toLocaleTimeString()}`, 50, 235);
    doc.text(`Payment Mode: ${order.paymentMethod}`, 50, 250);

    // Billed To
    doc.text('Billed To:', 50, 280);
    doc.text(order.user.name, 50, 295);
    doc.text(order.user.email, 50, 310);
    doc.text(`Mobile: ${order.shippingAddress.mobileNumber}`, 50, 325);

    const fullAddress = `${order.shippingAddress.flatHouseBuilding}, ${order.shippingAddress.areaStreetVillage}, ${order.shippingAddress.landmark ? order.shippingAddress.landmark + ', ' : ''}${order.shippingAddress.townCity}, ${order.shippingAddress.state} ${order.shippingAddress.pincode}`;
    doc.text(fullAddress, 50, 340);
    doc.text(order.shippingAddress.country, 50, 355);

    // Table Header
    const invoiceTableTop = 400;
    doc.fontSize(10);
    doc.rect(50, invoiceTableTop, 500, 20).stroke();
    doc.text('Item', 55, invoiceTableTop + 5);
    doc.text('Category', 200, invoiceTableTop + 5);
    doc.text('Qty', 300, invoiceTableTop + 5, { width: 50, align: 'right' });
    doc.text('Price', 370, invoiceTableTop + 5, { width: 70, align: 'right' });
    doc.text('Total', 450, invoiceTableTop + 5, { width: 90, align: 'right' });

    // Table Rows
    let currentY = invoiceTableTop + 20;
    order.orderItems.forEach(item => {
      doc.rect(50, currentY, 500, 20).stroke();
      doc.text(item.name, 55, currentY + 5);
      doc.text(item.product?.category || 'N/A', 200, currentY + 5);
      doc.text(item.qty, 300, currentY + 5, { width: 50, align: 'right' });
      doc.text(`INR ${item.price.toFixed(2)}`, 370, currentY + 5, { width: 70, align: 'right' });
      doc.text(`INR ${(item.qty * item.price).toFixed(2)}`, 450, currentY + 5, { width: 90, align: 'right' });
      currentY += 20;
    });

    // Calculate itemsPrice for backward compatibility
    const itemsPrice = order.itemsPrice || order.orderItems.reduce((acc, item) => acc + item.price * item.qty, 0);

    // Summary
    const summaryTop = currentY + 10;
    doc.text(`Subtotal: INR ${itemsPrice.toFixed(2)}`, 400, summaryTop);
    doc.text(`Shipping: INR ${order.shippingPrice.toFixed(2)}`, 400, summaryTop + 15);
    doc.text(`Tax: INR ${order.taxPrice.toFixed(2)}`, 400, summaryTop + 30);
    doc.font('Helvetica-Bold').text(`Total: INR ${order.totalPrice.toFixed(2)}`, 400, summaryTop + 50);

    doc.fontSize(10).text('Thank you for your business.', 50, doc.page.height - 50, { align: 'center', width: 500 });

    doc.end();
  } catch (error) {
    console.error('Error generating invoice:', error);
    res.status(500).json({ message: 'Error generating invoice' });
  }
};

const generateOrderSummary = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate('user', 'name email')
      .populate('orderItems.product', 'category');

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }
    if (!order.user || !order.shippingAddress) {
      return res.status(400).json({ message: 'User or shipping address not found in order' });
    }

    const doc = new PDFDocument({ margin: 50 });
    const buffers = [];
    doc.on('data', buffers.push.bind(buffers));
    doc.on('end', () => {
      const pdfData = Buffer.concat(buffers);
      res.writeHead(200, {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename=order-summary-${order._id}.pdf`,
        'Content-Length': pdfData.length,
      });
      res.end(pdfData);
    });

    const logoPath = path.resolve('logo.png');
    if (fs.existsSync(logoPath)) {
      doc.image(logoPath, 50, 45, { width: 50 });
    }

    doc.fontSize(20).text('Order Summary', { align: 'center' });
    doc.moveDown(2);

    // Seller and Buyer details
    doc.fontSize(12).text('Seller Details:', { underline: true });
    doc.text('Globit');
    doc.text('House no CN 63 G block Phase 1 Qutub vihar');
    doc.text('Goyla dairy South west delhi, 110071');
    doc.text('Mobile: +91 88601 57932');

    doc.moveDown();

    doc.fontSize(12).text('Shipping Address:', { underline: true });
    const fullAddress = `${order.shippingAddress.flatHouseBuilding}, ${order.shippingAddress.areaStreetVillage}, ${order.shippingAddress.landmark ? order.shippingAddress.landmark + ', ' : ''}${order.shippingAddress.townCity}, ${order.shippingAddress.state} ${order.shippingAddress.pincode}`;
    doc.text(order.user.name);
    doc.text(fullAddress);
    doc.text(order.shippingAddress.country);
    doc.text(order.shippingAddress.mobileNumber);

    doc.moveDown();
    doc.text(`Payment Mode: ${order.paymentMethod}`);
    doc.moveDown(2);

    // Items table
    doc.fontSize(12).text('Items:', { underline: true });
    const tableTop = doc.y + 15;
    doc.fontSize(10);
    doc.rect(50, tableTop, 500, 20).stroke();
    doc.text('Item', 55, tableTop + 5);
    doc.text('Category', 200, tableTop + 5);
    doc.text('Qty', 350, tableTop + 5, { width: 50, align: 'right' });
    doc.text('Price', 450, tableTop + 5, { width: 90, align: 'right' });

    let currentY = tableTop + 20;
    order.orderItems.forEach(item => {
      doc.rect(50, currentY, 500, 20).stroke();
      doc.text(item.name, 55, currentY + 5);
      doc.text(item.product?.category || 'N/A', 200, currentY + 5);
      doc.text(item.qty, 350, currentY + 5, { width: 50, align: 'right' });
      doc.text(`INR ${item.price.toFixed(2)}`, 450, currentY + 5, { width: 90, align: 'right' });
      currentY += 20;
    });



    doc.end();
  } catch (error) {
    console.error('Error generating order summary:', error);
    res.status(500).json({ message: 'Error generating order summary' });
  }
};

const generatePackingSlip = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate('user', 'name email')
      .populate('orderItems.product', 'category');
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    const doc = new PDFDocument({ margin: 50 });

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename=packing-slip-${order._id}.pdf`);

    doc.pipe(res);

    const logoPath = path.resolve('logo.png');
    if (fs.existsSync(logoPath)) {
      doc.image(logoPath, 50, 45, { width: 50 });
    }

    doc.fontSize(20).text('PACKING SLIP', { align: 'center' });

    doc.moveDown();
    doc.fontSize(10).text(`Order ID: ${order._id}`);
    doc.text(`Packing Date: ${new Date().toLocaleDateString()}`);

    const fullAddress = `${order.shippingAddress.flatHouseBuilding}, ${order.shippingAddress.areaStreetVillage}, ${order.shippingAddress.landmark ? order.shippingAddress.landmark + ', ' : ''}${order.shippingAddress.townCity}, ${order.shippingAddress.state} ${order.shippingAddress.pincode}`;

    doc.moveDown();
    doc.text('Customer Name:');
    doc.text(order.user.name);

    doc.moveDown();
    doc.text('Delivery Address:');
    doc.text(fullAddress);
    doc.text(order.shippingAddress.country);

    doc.moveDown(2);
    doc.fontSize(12).text('Items Packed:');
    const tableTop = doc.y + 15;
    doc.fontSize(10);
    doc.text('S.No', 50, tableTop);
    doc.text('Item Name', 100, tableTop);
    doc.text('Category', 250, tableTop);
    doc.text('Qty', 0, tableTop, { align: 'right' });
    doc.moveTo(50, tableTop + 15).lineTo(550, tableTop + 15).stroke();

    let i = 0;
    order.orderItems.forEach((item, index) => {
      const y = tableTop + 30 + (i * 20);
      doc.text(index + 1, 50, y);
      doc.text(item.name, 100, y);
      doc.text(item.product?.category || 'N/A', 250, y);
      doc.text(item.qty, 0, y, { align: 'right' });
      i++;
    });

    const bottomOfTable = tableTop + 30 + (order.orderItems.length * 20);




    doc.moveDown(4);
    doc.text('Checked & Packed By:', 400, bottomOfTable + 150);
    doc.text('_________________', 400, bottomOfTable + 170);
    doc.text('Signature:', 400, bottomOfTable + 200);
    doc.text('_________________', 400, bottomOfTable + 220);

    doc.end();
  } catch (error) {
    console.error('Error generating packing slip:', error);
    res.status(500).send('Error generating packing slip');
  }
};

const generateShippingLabel = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate('user', 'name email')
      .populate('orderItems.product', 'category');
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    const doc = new PDFDocument({ margin: 50 });

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename=shipping-label-${order._id}.pdf`);

    doc.pipe(res);

    const logoPath = path.resolve('logo.png');
    if (fs.existsSync(logoPath)) {
      doc.image(logoPath, 50, 45, { width: 50 });
    }

    doc.fontSize(25).text('SHIPPING LABEL', { align: 'center' });

    doc.moveDown(2);
    doc.fontSize(12).text('Courier Partner: __________________');
    doc.text('Tracking ID: __________________');

    doc.moveDown(2);
    doc.fontSize(14).text('From (Seller):');
    doc.text('Globit');
    doc.text('House no CN 63 G block Phase 1 Qutub vihar');
    doc.text('Goyla dairy South west delhi, 110071');
    doc.text('Contact: +91 88601 57932');

    const fullAddress = `${order.shippingAddress.flatHouseBuilding}, ${order.shippingAddress.areaStreetVillage}, ${order.shippingAddress.landmark ? order.shippingAddress.landmark + ', ' : ''}${order.shippingAddress.townCity}, ${order.shippingAddress.state} ${order.shippingAddress.pincode}`;

    doc.moveDown(2);
    doc.fontSize(14).text('To (Customer):');
    doc.fontSize(12).text(order.user.name);
    doc.text(fullAddress);
    doc.text(order.shippingAddress.country);
    doc.font('Helvetica-Bold').fontSize(16).text(order.shippingAddress.mobileNumber);

    doc.moveDown();
    doc.fontSize(12).text('Item Categories:');
    const uniqueCategories = [...new Set(order.orderItems.map(item => item.product?.category || 'N/A'))].join(', ');
    doc.text(uniqueCategories);



    doc.end();
  } catch (error) {
    console.error('Error generating shipping label:', error);
    res.status(500).send('Error generating shipping label');
  }
};

export { generateInvoice, generateOrderSummary, generatePackingSlip, generateShippingLabel };
