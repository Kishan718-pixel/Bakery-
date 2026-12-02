document.addEventListener("DOMContentLoaded", function () {
  // 1. Current page ke nav link ko active mark karna
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  const navLinks = document.querySelectorAll("header nav a");

  navLinks.forEach((link) => {
    const linkPage = link.getAttribute("href");
    if (linkPage === currentPage) {
      link.classList.add("active");
      link.style.fontWeight = "bold";
      link.style.textDecoration = "underline";
    }
  });

  // 2. Footer "More" button toggle
  const moreBtn = document.getElementById("moreBtn");
  const extraInfo = document.getElementById("extraInfo");

  if (moreBtn && extraInfo) {
    moreBtn.addEventListener("click", function () {
      const isHidden = extraInfo.style.display === "none";
      extraInfo.style.display = isHidden ? "block" : "none";
      moreBtn.textContent = isHidden ? "Less" : "More";
    });
  }

  // 3. Footer contact form handle karna
  const messageForm = document.getElementById("footerMessageForm");
  const formStatus = document.getElementById("formStatus");

  if (messageForm && formStatus) {
    messageForm.addEventListener("submit", function (event) {
      event.preventDefault(); // Page reload hone se rokta hai

      const name = document.getElementById("senderName").value.trim();
      const email = document.getElementById("senderEmail").value.trim();
      const message = document.getElementById("senderMessage").value.trim();

      if (!name || !email || !message) {
        formStatus.style.color = "red";
        formStatus.textContent = "Please fill out all fields.";
        return;
      }

      formStatus.style.color = "green";
      formStatus.textContent = `Thank you, ${name}! Your message has been received.`;
      messageForm.reset();
    });
  }
});