const BOT_TOKEN = "8484431507:AAFmhueqAuOIOxFNlp6IQ65Y4bBmZE8VedI";
const CHAT_ID = "7942893841";

// Tab switching
document.querySelectorAll(".tab-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
    document.querySelectorAll(".tab-content").forEach(t => t.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(btn.dataset.tab).classList.add("active");
  });
});

// Function to show status with small, centered logo and auto-remove
function showStatus(statusDiv, message) {
  statusDiv.innerHTML = `<img src="https://cdn-icons-png.flaticon.com/512/190/190411.png" alt="✔"> ${message}`;
  statusDiv.style.display = "block";
  setTimeout(() => {
    statusDiv.style.display = "none";
  }, 5000); // 5 seconds
}

// Buyer Form
document.getElementById("buyerForm").addEventListener("submit", async e => {
  e.preventDefault();
  const f = e.target;
  const statusDiv = document.getElementById("buyerStatus");

  const msgText = `📦 New Buyer Order!\nBuyer: ${f.buyer.value}\nSeller: ${f.seller.value}\nGroup/Channel: ${f.groupLink.value}\nAmount: ${f.amount.value} ETB\nPhone: ${f.phone.value}\nProof Text: ${f.proofText.value}`;
  await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage?chat_id=${CHAT_ID}&text=${encodeURIComponent(msgText)}`);

  if(f.proofFile.files[0]){
    const formData = new FormData();
    formData.append("chat_id", CHAT_ID);
    formData.append("photo", f.proofFile.files[0]);
    await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendPhoto`, { method: "POST", body: formData });
  }

  f.reset();
  showStatus(statusDiv, "Your order is ongoing. Please wait 5–10 minutes.");
});

// Seller Form
document.getElementById("sellerForm").addEventListener("submit", async e => {
  e.preventDefault();
  const f = e.target;
  const statusDiv = document.getElementById("sellerStatus");

  const msg = `✅ Delivery submitted!\nSeller: ${f.seller.value}\nBuyer: ${f.buyer.value}\nLink: ${f.link.value}\nProof: ${f.proof.value}`;
  await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage?chat_id=${CHAT_ID}&text=${encodeURIComponent(msg)}`);

  f.reset();
  showStatus(statusDiv, "Your delivery is ongoing. Please wait 5–10 minutes.");
});

// Feedback Form
document.getElementById("feedbackForm").addEventListener("submit", async e => {
  e.preventDefault();
  const f = e.target;
  const statusDiv = document.getElementById("feedbackStatus");

  const msgText = `💬 Feedback from ${f.username.value}:\n${f.message.value}`;
  await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage?chat_id=${CHAT_ID}&text=${encodeURIComponent(msgText)}`);

  f.reset();
  showStatus(statusDiv, "Feedback sent successfully!");
});