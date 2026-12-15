export const site = {
  name: "Duotek Software",
  legalName: "DUOTEK Information Technologies LLC",
  parent: "Duotek Group",
  url: "https://software.duotek.ae/",
  parentUrl: "https://duotek.ae/",
  location: "Dubai, United Arab Emirates",
  phone: "+971 50 504 9838",
  phoneTel: "+971505049838",
  email: "sales@duotek.ae",
  whatsapp: "971505049838",
  whatsappMessage: "Hello Duotek Software, I would like to discuss a website development project.",
  instagram: "https://www.instagram.com/duotekit/",
  facebook: "https://www.facebook.com/share/1C9YsbggDi/?mibextid=wwXIfr",
  analyticsId: "G-VCD0B7H0G0",
  web3formsKey: "c4aa15c7-6c6f-4710-814a-abb81bd245cd",
} as const;
export const whatsappUrl = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(site.whatsappMessage)}`;
