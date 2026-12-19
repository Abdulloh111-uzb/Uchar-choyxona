export const config = {
  googleMapsKey: (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined)?.trim() || '',
  formsEndpoint: (import.meta.env.VITE_FORMS_ENDPOINT as string | undefined)?.trim() || '',
  contactEmail: (import.meta.env.VITE_CONTACT_EMAIL as string | undefined) || 'hello@example.com',
  contactPhone: (import.meta.env.VITE_CONTACT_PHONE as string | undefined) || '+998 00 000 00 00',
  contactAddress: (import.meta.env.VITE_CONTACT_ADDRESS as string | undefined) || 'Samarkand, Uzbekistan',
};
