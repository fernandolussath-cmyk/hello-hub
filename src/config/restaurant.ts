export const RESTAURANT = {
  name: "SULEIMAN",
  address: "Rua Sagrada Esperança, Cuito, Bié, Angola",
  locationLabel: "Cuito · Bié · Angola",
  /**
   * Add the official WhatsApp number in international format without spaces,
   * for example the country code followed by the local number.
   * Leave empty until the restaurant confirms the correct contact.
   */
  whatsappNumber: "244931243054",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent("Rua Sagrada Esperança, Cuito, Bié, Angola"),
} as const;
