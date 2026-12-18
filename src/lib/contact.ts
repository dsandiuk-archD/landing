// The one place the clinic's contacts live: every section, button and link takes them from here.
export const CLINIC = {
  phone: {
    display: "058-524-7065",
    // International form without the leading zero of the local number.
    international: "+972585247065",
  },
  address: {
    // What maps and Waze search for; the address people read is in messages/<language>.json (contact.address).
    query: "התשבי 34 חיפה",
  },
} as const;

const digits = (value: string) => value.replace(/\D/g, "");

// WhatsApp chat with the clinic; with a text, the message is already typed in and the person only presses send.
export function whatsappLink(text?: string): string {
  const base = `https://wa.me/${digits(CLINIC.phone.international)}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

export function telLink(): string {
  return `tel:${CLINIC.phone.international}`;
}

export function mapsLink(): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CLINIC.address.query)}`;
}

export function wazeLink(): string {
  return `https://waze.com/ul?q=${encodeURIComponent(CLINIC.address.query)}&navigate=yes`;
}
