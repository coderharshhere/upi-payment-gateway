$(document).ready(function () {
  // Hardcoded UPI ID exactly as requested by user
  const merchantVpa = "8435273042@ptyes"; 

  // Toggle payment sections
  $('input[name="method"]').on('change', function () {
    $('.payment-section').hide();
    const method = $(this).val();
    if (method === 'upi') {
      $('#upi-section').show();
    } else {
      $('#status').text('Card/NetBanking are not available for direct UPI payments.').addClass('error');
    }
  });

  // Generate link and QR code
  $('#gen-btn').on('click', function (e) {
    e.preventDefault();
    const name = $('#cust-name').val().trim();
    const amount = $('#pay-amount').val().trim();

    if (!name) {
      $('#status').removeClass('success').addClass('error').text('Please enter your name.');
      return;
    }
    if (!amount || amount <= 0) {
      $('#status').removeClass('success').addClass('error').text('Please enter a valid amount.');
      return;
    }

    $('#status').removeClass('error success').text('');
    
    // Generate standard UPI Intent URL
    const upiUrl = `upi://pay?pa=${merchantVpa}&pn=${encodeURIComponent(name)}&am=${amount}&cu=INR&tn=Payment from ${encodeURIComponent(name)}`;
    
    // Create QR
    $('#qr-container').empty().show();
    new QRCode(document.getElementById('qr-container'), {
      text: upiUrl,
      width: 160,
      height: 160,
      colorDark: '#000',
      colorLight: '#fff',
    });

    // Update buttons
    $('#gen-btn').hide();
    $('#pay-link').attr('href', upiUrl).show();
    $('#pay-btn').text(`Pay ₹${amount} via UPI App`).css('width', '100%');
    
    // Inform user
    $('#status').text('Scan QR from any UPI App or click the button below to pay directly on Mobile.').css('color', 'var(--text-color)');
  });
});
