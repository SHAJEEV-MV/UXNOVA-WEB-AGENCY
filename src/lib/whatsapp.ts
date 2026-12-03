/**
 * WhatsApp click-to-chat links. The number lives ONLY in .env (PUBLIC_WHATSAPP_NUMBER).
 * The visitor must press Send in WhatsApp themselves; nothing is sent automatically.
 */
const raw = (import.meta.env.PUBLIC_WHATSAPP_NUMBER as string | undefined) ?? '';
const number = raw.replace(/\D/g, ''); // digits only, with country code

export const whatsappMessages = {
  general: 'Hello UXNOVA, I would like to know more about your digital services.',
  quote: 'Hello UXNOVA, I would like a free quote for my project.',
  starter: 'Hello UXNOVA, I am interested in the Starter website package priced at ₹9,999.',
  business: 'Hello UXNOVA, I am interested in the Business website package priced at ₹14,999.',
  premium: 'Hello UXNOVA, I am interested in the Premium website package priced at ₹24,999.',
  custom: 'Hello UXNOVA, I would like to discuss a custom website or web application project.',
  // Service-specific enquiries
  serviceWebsite: 'Hello UXNOVA, I would like to know more about Website Design & Development.',
  serviceWebApp: 'Hello UXNOVA, I would like to know more about Web Application Development.',
  serviceAutomation: 'Hello UXNOVA, I would like to know more about AI & Business Automation.',
  serviceUiux: 'Hello UXNOVA, I would like to know more about UI/UX Design.',
  eduGrowth: 'Hello UXNOVA, I would like to know more about UXNOVA EduGrowth for my institution.',
} as const;

export type WhatsappTopic = keyof typeof whatsappMessages;

export function whatsappUrl(topicOrMessage: WhatsappTopic | (string & {}) = 'general'): string {
  const text =
    topicOrMessage in whatsappMessages
      ? whatsappMessages[topicOrMessage as WhatsappTopic]
      : topicOrMessage;
  if (!number) return '#whatsapp-number-missing';
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}

export const whatsappConfigured = number.length > 0;
