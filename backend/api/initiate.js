const express = require('express');
const router = express.Router();
const { v4: uuidv4 } = require('uuid');
const axios = require('axios');
require('dotenv').config();

router.post('/initiate', async (req, res) => {
  const { amount, upiId, description } = req.body;
  const txnId = uuidv4();

  // NPCI sandbox payload example
  const payload = {
    merchantVpa: process.env.MERCHANT_VPA || 'merchant@upi',
    txnId,
    amount: amount ? amount.toString() : "100.00",
    currency: "INR",
    payerVpa: upiId || 'test@upi',
    description: description || "Demo UPI payment"
  };

  // Mock response for now (since we don't have real credentials)
  // In a real app, you would sign the request and POST to sandbox endpoint
  // const signature = require('crypto').createHmac('sha256', process.env.CLIENT_SECRET).update(JSON.stringify(payload)).digest('hex');
  
  // Returning mock data for demonstration
  const mockPaymentUrl = `upi://pay?pa=${payload.merchantVpa}&pn=Demo%20Merchant&am=${payload.amount}&cu=INR&tr=${txnId}`;

  res.json({ txnId, paymentUrl: mockPaymentUrl });
});

module.exports = router;
