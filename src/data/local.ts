// Local SEO settings. Edit this one file and every blog page updates.
// Add the cities or region the business wants to rank in. Real places only.

export const site = {
  name: 'Physio/Sci Laboratories',
  url: 'https://physioci.vercel.app', // change to the final domain when it goes live
  logo: '/images/logo.png',
  // Fill these in when the client confirms them (used in the structured data for Google):
  phone: '' as string,
  email: '' as string,
  street: '' as string,
};

// Example: [{ city: 'Pasadena', state: 'CA' }, { city: 'Los Angeles', state: 'CA' }]
export const localAreas: { city: string; state: string }[] = [];

export const hasLocal = localAreas.length > 0;
export const areaNames = localAreas.map((a) => `${a.city}, ${a.state}`);
export const areaList = (() => {
  const n = localAreas.map((a) => a.city);
  if (n.length <= 1) return n.join('');
  return `${n.slice(0, -1).join(', ')} and ${n[n.length - 1]}`;
})();
