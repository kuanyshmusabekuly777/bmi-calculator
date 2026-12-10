// Client-side validation: checks the form before it is sent to the server.
// The server validates again, because client checks can be bypassed.
const form = document.querySelector('.form');
const messageBox = document.querySelector('.client-error');

function checkField(input, label) {
  const raw = input.value.trim();
  if (raw === '') return `${label} is required.`;

  const value = Number(raw);
  if (!Number.isFinite(value)) return `${label} must be a number.`;
  if (value <= 0) return `${label} must be a positive number.`;

  return null;
}

form.addEventListener('submit', (event) => {
  const weightInput = form.elements.weight;
  const heightInput = form.elements.height;

  const errors = [
    checkField(weightInput, 'Weight'),
    checkField(heightInput, 'Height'),
  ].filter(Boolean);

  weightInput.classList.toggle('invalid', Boolean(checkField(weightInput, 'Weight')));
  heightInput.classList.toggle('invalid', Boolean(checkField(heightInput, 'Height')));

  if (errors.length > 0) {
    event.preventDefault(); // stop the form from being sent
    // textContent (not innerHTML) so text is never interpreted as HTML
    messageBox.replaceChildren(
      ...errors.map((text) => {
        const p = document.createElement('p');
        p.textContent = text;
        return p;
      })
    );
    messageBox.hidden = false;
  } else {
    messageBox.hidden = true;
  }
});
