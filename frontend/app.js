// app.js – Handles UI interactions and initiates payment via backend (placeholder)
$(document).ready(function () {
  const amount = 100; // ₹100 (example)
  const defaultUpi = "test@upi";

  // Show/hide sections based on selected method
  $('input[name="method"]').on('change', function () {
    $('.payment-section').hide();
    const method = $(this).val();
    if (method === 'upi') {
      $('#upi-section').show();
      generateQRCode();
    } else {
      // For card/netbanking we would open a modal (placeholder)
      $('#status').text('Card/NetBanking flow not implemented in static demo').addClass('error');
    }
  });

  // Generate QR code for static UPI URL (fallback when backend not available)
  function generateQRCode() {
    const upiId = $('#upi-id').val() || defaultUpi;
    const qrData = `upi://pay?pa=${upiId}&pn=Demo%20Merchant&am=${amount}&cu=INR`;
    $('#qr-container').empty();
    new QRCode(document.getElementById('qr-container'), {
      text: qrData,
      width: 180,
      height: 180,
      colorDark: '#000',
      colorLight: '#fff',
    });
  }

  // Update QR when user types UPI ID
  $('#upi-id').on('input', generateQRCode);

  // Pay button – in a real deployment this would call backend API
  $('#pay-btn').on('click', function () {
    const method = $('input[name="method"]:checked').val();
    if (method === 'upi') {
      // Simulate immediate success for demo purposes
      $('#status').removeClass('error').addClass('success').text('Payment simulated: SUCCESS!');
    } else {
      $('#status').removeClass('success').addClass('error').text('Only UPI demo works in static version');
    }
  });
});
