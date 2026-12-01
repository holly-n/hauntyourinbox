function sendEmail() {
    const templateParams = {
        email: document.getElementById('emailInput').value
    };
    emailjs
    .send('service_8rix7ki', 'template_5qgbdl3', templateParams)
    .then(() => {
        alert('Email sent successfully!');
    })
    .catch(() => alert('Failed to send.'));
}