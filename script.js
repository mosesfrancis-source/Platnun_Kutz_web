(function () {
  const form = document.getElementById("booking-form");
  const status = document.getElementById("form-status");
  const year = document.getElementById("year");

  year.textContent = new Date().getFullYear();

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const formData = new FormData(form);
    const payload = {
      name: String(formData.get("name") || "").trim(),
      email: String(formData.get("email") || "").trim(),
      service: String(formData.get("service") || "").trim(),
      date: String(formData.get("date") || "").trim(),
    };

    if (!payload.name || !payload.email || !payload.service || !payload.date) {
      status.textContent = "Please complete all fields.";
      return;
    }

    localStorage.setItem("latestBooking", JSON.stringify(payload));
    status.textContent = "Booking received. We'll contact you shortly.";
    form.reset();
  });
})();
