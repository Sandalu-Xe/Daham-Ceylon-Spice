export const site = {
  name: 'Daham Ceylon Spice',
  email: 'dahamceylonspice@gmail.com',
  phone: '+64223104144',
  phoneLabel: '+64 22 310 4144',
  whatsappUrl: 'https://wa.me/64223104144',
  address: '24A, Totara View, Wellsford, 0900, Auckland, New Zealand',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=24A,+Totara+View,+Wellsford,+0900,+Auckland,+New+Zealand',
  instagramUrl: 'https://www.instagram.com/dahamceylonspice?avpt=aHV4NWhyZ2ZxMHFx',
  facebookUrl: 'https://www.facebook.com/share/1CMNTAxyEJ/',
} as const;

export const navigation = [
  { name: 'Home', href: '/' },
  { name: 'About Us', href: '/about' },
  { name: 'The Collection', href: '/collection' },
  { name: 'Gallery', href: '/gallery' },
  { name: 'Certifications', href: '/certification' },
  { name: 'Contact', href: '/contact' },
] as const;

export function whatsappInquiryUrl(productTitle: string): string {
  return `${site.whatsappUrl}?text=${encodeURIComponent(`Inquiry about ${productTitle}`)}`;
}
