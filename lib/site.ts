export const SITE = {
  name: "Sir Hussain Coaching Center",
  facebook: "https://www.facebook.com/people/Sir-Hussain-Coaching-Center/100063935982151/",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "923334346778",
  whatsappMsg: "Assalam o Alaikum! I want to know about admission at Sir Hussain Coaching Center.",
};
export const waLink = () =>
  `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(SITE.whatsappMsg)}`;
export const PHONE_DISPLAY = "+92 333 4346778";
