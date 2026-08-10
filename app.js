// app.js – Handles UI interactions and initiates payment via backend
$(document).ready(function () {
  const amount = 100; // ₹100 (example)
  const defaultUpi = "test@upi";
  const BACKEND_URL = "https://backend-taupe-rho-703wiu28eh.vercel.app";

  // Show/hide sections based on selected method
  $('input[name="method"]').on('change', function () {
    $('.payment-section').hide();
    const method = $(this).val();
    if (method === 'upi') {
      $('#upi-section').show();
    } else {
      $('#status').text('Card/NetBanking flow not implemented in static demo').addClass('error');
    }
  });

  // Pay button – calls backend API to initiate payment
  $('#pay-btn').on('click', async function () {
    const method = $('input[name="method"]:checked').val();
    if (method !== 'upi') {
      $('#status').removeClass('success').addClass('error').text('Only UPI demo works in static version');
      return;
    }

    const upiId = $('#upi-id').val() || defaultUpi;
    $('#status').removeClass('error success').text('Initiating payment...').css('color', 'white');

    try {
      const resp = await fetch(`${BACKEND_URL}/api/payments/initiate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount, upiId, description: "Demo payment" })
      });
      const data = await resp.json();

      // Show QR returned from backend
      $('#qr-container').empty();
      new QRCode(document.getElementById('qr-container'), {
        text: data.paymentUrl,
        width: 180,
        height: 180,
        colorDark: '#000',
        colorLight: '#fff',
      });

      $('#status').text('Payment initiated. Scan QR or approve request on your UPI app. Waiting for status...');

      // Start polling status every 5 seconds
      const poll = setInterval(async () => {
        try {
          const statusResp = await fetch(`${BACKEND_URL}/api/payments/status/${data.txnId}`);
          const statusData = await statusResp.json();
          if (statusData.status === "SUCCESS") {
            clearInterval(poll);
            $('#status').addClass('success').removeClass('error').text('Payment SUCCESS! Ref: ' + statusData.paymentId);
          } else if (statusData.status === "FAILED") {
            clearInterval(poll);
            $('#status').addClass('error').removeClass('success').text('Payment FAILED');
          }
        } catch (err) {
          console.error("Polling error", err);
        }
      }, 5000);
      
    } catch (e) {
      console.error(e);
      $('#status').addClass('error').removeClass('success').text('Error invoking backend API');
    }
  });
});
