const express = require('express');
const router = express.Router();

router.get('/status/:txnId', async (req, res) => {
  const { txnId } = req.params;

  // Mock response for now
  // In a real app, you would poll the sandbox endpoint for the transaction status
  
  // Let's simulate a success if we call it
  res.json({ status: "SUCCESS", paymentId: "MOCK_PAYMENT_ID_" + txnId });
});

module.exports = router;
