/* =========================================================================
   PORTFOLIO INTERACTIVITY SCRIPT
   1. Cursor Light Spotlight Effect
   2. Copy Email Button Handler
========================================================================= */

// 1. Track mouse movement and update CSS variables (--mouse-x, --mouse-y)
//    so the #cursor-light radial gradient follows the cursor smoothly.
const cursorLight = document.getElementById('cursor-light');

window.addEventListener('mousemove', (e) => {
  cursorLight.style.setProperty('--mouse-x', e.clientX + 'px');
  cursorLight.style.setProperty('--mouse-y', e.clientY + 'px');
});

// 2. Copy email address to clipboard when "Copy Email" button is clicked
function copyEmail() {
  const email = 'pushkaravhad15@gmail.com';
  const btn = document.getElementById('copy-btn');

  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(email);
  } else {
    // Fallback for non-HTTPS/file:// contexts
    const tempInput = document.createElement('input');
    tempInput.value = email;
    document.body.appendChild(tempInput);
    tempInput.select();
    document.execCommand('copy');
    document.body.removeChild(tempInput);
  }

  btn.textContent = 'Email Copied!';

  // Reset button label back to "Copy Email" after 2 seconds
  setTimeout(() => {
    btn.textContent = 'Copy Email';
  }, 2000);
}
