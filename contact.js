// Sends the contact form without leaving the page. Without JavaScript the form still posts normally.
const form = document.querySelector("#contact-form");
const status = document.querySelector("#f-status");
form.addEventListener("submit", async event => {
  event.preventDefault();
  const button = form.querySelector("button");
  button.disabled = true;
  status.textContent = "Sending…";
  try {
    const response = await fetch(form.action, { method: "POST", headers: { Accept: "application/json" }, body: new FormData(form) });
    const result = await response.json();
    if (!response.ok || !result.success) throw new Error("not sent");
    form.reset();
    status.textContent = "Thank you. Your message has been sent.";
  } catch {
    status.textContent = "Your message could not be sent. Please write to hello@brunodoran.com instead.";
  }
  button.disabled = false;
});
