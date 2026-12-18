import type { Client } from "@/types";

/*
  TODO (owner): add clients only with their official logo file and written permission to publish.
  Drop the logo under public/images/clients and add an entry, for example:
  { id: "nama-klien", name: "Nama Klien", logo: "/images/clients/nama-klien.svg", published: true }
*/
export const clients: Client[] = [];

export const publishedClients = clients.filter((c) => c.published);
