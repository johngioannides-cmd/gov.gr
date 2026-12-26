const demoDate = document.querySelector("#demo-date");
const qrTarget = document.querySelector("#qr-code");

if (demoDate) {
  demoDate.textContent = new Intl.DateTimeFormat("en", {
    year: "numeric",
    month: "short",
    day: "2-digit",
  }).format(new Date());
}

if (qrTarget && window.QRCode) {
  const verificationUrl = new URL("verify.html", window.location.href).href;

  new QRCode(qrTarget, {
    text: verificationUrl,
    width: 168,
    height: 168,
    colorDark: "#082b58",
    colorLight: "#ffffff",
    correctLevel: QRCode.CorrectLevel.M,
  });
}
