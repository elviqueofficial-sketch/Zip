// utils/helpers.ts

/** Format ISO date string to readable date */
export function formatDate(value: string | undefined | null): string {
  if (!value) return '—';
  return new Date(value).toLocaleDateString('en-IN', {
    day: '2-digit', month: 'short', year: 'numeric',
  });
}

/** Format number as Indian rupees */
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency', currency: 'INR', maximumFractionDigits: 0,
  }).format(amount);
}

/** Build a WhatsApp wa.me deep link */
export function buildWhatsAppLink(phone: string, message: string): string {
  const cleaned = phone.replace(/[\s\-+()]/g, '');
  return `https://wa.me/${cleaned}?text=${encodeURIComponent(message)}`;
}

/** Default reminder message template */
export function buildReminderMessage(name: string, dueAmount: number, dueDate: string): string {
  return `Hello ${name}! 🏋️ Reminder from IronForge Gym.\n\nYour membership fee of ₹${dueAmount} is due on ${dueDate}.\n\nPlease clear your dues to keep your access active.\n\nThank you! 💪\n— IronForge Gym`;
}

/** True if due date is in the past */
export function isOverdue(dueDate: string): boolean {
  return new Date(dueDate) < new Date();
}

/** Get 1–2 letter initials from a name */
export function getInitials(name: string): string {
  return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
}

/** Merge class names */
export function cn(...classes: (string | boolean | undefined | null)[]): string {
  return classes.filter(Boolean).join(' ');
}

/** Truncate text with ellipsis */
export function truncate(str: string, len = 60): string {
  return str.length > len ? str.slice(0, len) + '…' : str;
}
