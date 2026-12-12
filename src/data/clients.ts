import type { Client } from "@/types";

/*
  DUMMY DATA for local preview. These are fictional names with placeholder wordmark SVGs, not real clients.
  TODO (owner): replace with real clients only, each with the official logo file and written permission to publish.
  Drop logos under public/images/clients and set `clientsAreDummy` to false.
*/
export const clientsAreDummy = true;

export const clients: Client[] = [
  { id: "kopi-senja", name: "Kopi Senja", logo: "/images/clients/kopi-senja.svg", published: true },
  { id: "studio-arunika", name: "Studio Arunika", logo: "/images/clients/studio-arunika.svg", published: true },
  { id: "hotel-melati-raya", name: "Hotel Melati Raya", logo: "/images/clients/hotel-melati-raya.svg", published: true },
  { id: "cipta-bersama", name: "Cipta Bersama", logo: "/images/clients/cipta-bersama.svg", published: true },
  { id: "galeri-lintang", name: "Galeri Lintang", logo: "/images/clients/galeri-lintang.svg", published: true },
  { id: "yayasan-pelita", name: "Yayasan Pelita", logo: "/images/clients/yayasan-pelita.svg", published: true },
];

export const publishedClients = clients.filter((c) => c.published);
