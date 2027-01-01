const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("in-view");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".section, .hero-copy, .hero-image, .trust-strip, .product-feature, .product-list article, .capability-visual, .capability-copy, .workflow > div, .details-right, .details-left, .enquiry-heading, .enquiry-form").forEach(el => {
  el.classList.add("reveal");
  revealObserver.observe(el);
});

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");
menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}));
document.getElementById("year").textContent = new Date().getFullYear();

const rfqForm = document.getElementById("enquiryForm");
rfqForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!rfqForm.reportValidity()) return;
  const data = new FormData(rfqForm);
  const fields = [
    ["Contact person", data.get("name")],
    ["Company / brand", data.get("company")],
    ["Business email", data.get("email")],
    ["WhatsApp / phone", data.get("phone")],
    ["Destination country", data.get("country")],
    ["Delivery city / postcode", data.get("destination")],
    ["Garment category", data.get("product")],
    ["Estimated quantity", data.get("quantity")],
    ["Fabric preference", data.get("fabric")],
    ["GSM / fabric weight", data.get("gsm")],
    ["Fit / style", data.get("fit")],
    ["Target delivery", data.get("timeline")],
    ["Branding / finishing", data.get("branding")],
    ["Size ratio, colours and specifications", data.get("details")],
    ["Additional notes / tech pack", data.get("attachments")]
  ];
  const message = "TAMILE’ — BUYER REQUEST FOR QUOTATION\n\n" + fields.map(([label, value]) => `${label}: ${value || "Not provided"}`).join("\n");
  document.getElementById("sendWhatsApp").href = "https://wa.me/919087940431?text=" + encodeURIComponent("Hello TAMILE’, please review my garment RFQ.\n\n" + message);
  document.getElementById("sendEmail").href = "mailto:navintamilraj3819@gmail.com?subject=" + encodeURIComponent("TAMILE’ RFQ — " + data.get("product") + " — " + data.get("company")) + "&body=" + encodeURIComponent(message);
  document.getElementById("rfqActions").hidden = false;
  document.getElementById("rfqActions").scrollIntoView({ behavior: "smooth", block: "nearest" });
});
