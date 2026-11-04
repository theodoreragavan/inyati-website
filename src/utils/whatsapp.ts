export interface WhatsAppUrlOptions {
  phone: string;
  clientName?: string;
  service?: string;
  location?: string;
  hasPlans?: boolean;
  notes?: string;
}

export function formatPhoneNumber(phone: string): string {
  // Strip all non-digit characters
  const digitsOnly = phone.replace(/\D/g, '');
  // If starts with 0 and has 10 digits (e.g. 0760887418 -> 27760887418)
  if (digitsOnly.startsWith('0') && digitsOnly.length === 10) {
    return '27' + digitsOnly.slice(1);
  }
  return digitsOnly;
}

export function generateWhatsAppUrl(options: WhatsAppUrlOptions): string {
  const cleanPhone = formatPhoneNumber(options.phone);

  let message = `Hello Yathin! I'm interested in discussing a construction project with Inyati Turnkey Construction.`;

  if (options.clientName) {
    message = `Hi Yathin, my name is ${options.clientName.trim()}. I'm reaching out regarding a construction project with Inyati Turnkey Construction.`;
  }

  const details: string[] = [];
  if (options.service) {
    details.push(`• Service/Scope: ${options.service}`);
  }
  if (options.location) {
    details.push(`• Location: ${options.location}`);
  }
  if (options.hasPlans !== undefined) {
    details.push(
      options.hasPlans
        ? `• Architectural Plans: Yes, I have approved plans ready for quoting.`
        : `• Architectural Plans: Need architectural assistance / drawings.`
    );
  }
  if (options.notes) {
    details.push(`• Project Notes: ${options.notes}`);
  }

  if (details.length > 0) {
    message += `\n\nProject Details:\n${details.join('\n')}\n\nCould we schedule a site consultation or review my plans?`;
  } else {
    message += `\n\nCould we arrange a quick chat or site consultation?`;
  }

  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}
