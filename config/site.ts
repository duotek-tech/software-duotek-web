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
  ogImage: "https://software.duotek.ae/images/og-software.jpg",
  whatsapp: "971505049838",
  whatsappMessage: "Hello Duotek Software, I would like to discuss a website, mobile app or custom software project.",
  instagram: "https://www.instagram.com/duotekit/",
  facebook: "https://www.facebook.com/share/1C9YsbggDi/?mibextid=wwXIfr",
  analyticsId: "G-VCD0B7H0G0",
  web3formsKey: "ed095505-2274-421f-b147-0297765afcc6",
} as const;
export const whatsappUrl = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(site.whatsappMessage)}`;
