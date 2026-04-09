document.addEventListener('DOMContentLoaded', function () {
  const form = document.getElementById('contactForm');
  const status = document.getElementById('status');

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    status.textContent = 'Sending...';

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const message = document.getElementById('message').value;

    const body = `Name: ${name}<br/>Email: ${email}<br/>Phone: ${phone}<br/><br/>Message:<br/>${message}`;

    // Using SMTPJS with a dummy SecureToken — replace with your token or use server-side delivery.
    Email.send({
      SecureToken: "00000000-0000-0000-0000-000000000000",
      To: "propertytrustr@gmail.com",
      From: email,
      Subject: "New contact form message — PropertyTrust",
      Body: body
    }).then(function (response) {
      console.log('SMTPJS response:', response);
      if (response === 'OK') {
        status.textContent = 'Message sent — thank you!';
        form.reset();
      } else {
        status.textContent = 'Failed to send (demo token). Check console.';
      }
    }).catch(function (err) {
      console.error(err);
      status.textContent = 'Error sending message. See console for details.';
    });
  });
});
