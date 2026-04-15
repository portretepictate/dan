const form = document.getElementById('orderForm');
const summaryBox = document.getElementById('summary');
const summaryText = document.getElementById('summaryText');

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const data = new FormData(form);
  const fields = Object.fromEntries(data.entries());

  const summary = [
    `Nume: ${fields.name}`,
    `Telefon: ${fields.phone}`,
    `Email: ${fields.email}`,
    `Oraș: ${fields.city}`,
    `Personaje: ${fields.characters}`,
    `Fundal: ${fields.background}`,
    `Ambalare: ${fields.packaging}`,
    `Plată: ${fields.payment}`,
    `Data livrare: ${fields.deliveryDate || 'neselectată'}`,
    `Mesaj pe tablou: ${fields.message || 'fără mesaj'}`,
    `Link poză: ${fields.photoLink}`,
    '',
    'Trimite acest rezumat la: portretepictate@gmail.com'
  ].join('\n');

  summaryText.textContent = summary;
  summaryBox.hidden = false;
  summaryBox.scrollIntoView({ behavior: 'smooth', block: 'start' });
});
