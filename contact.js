// Sends the contact form without leaving the page. Without JavaScript the form still posts normally.
const form = document.querySelector("#contact-form");
const status = document.querySelector("#f-status");
form.addEventListener("submit", async event => {
  event.preventDefault();
  const button = form.querySelector("button");
  button.disabled = true;
  status.textContent = "Sending…";
  let response;
  try {
    response = await fetch(form.action, { method: "POST", headers: { Accept: "application/json" }, body: new FormData(form) });
  } catch {
    // The browser blocked the background request (an ad blocker, for example): post the form the ordinary way.
    button.disabled = false;
    form.submit();
    return;
  }
  const result = await response.json().catch(() => ({}));
  if (response.ok && result.success) {
    form.reset();
    status.textContent = "Thank you. Your message has been sent.";
  } else {
    status.textContent = `Your message could not be sent (code ${response.status}). Please try again later, or use one of the social media links on this page.`;
  }
  button.disabled = false;
});
