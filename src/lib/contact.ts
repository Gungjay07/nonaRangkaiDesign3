/** The contact drawer lives once in the header; anything on the page can ask it to open. */
export const CONTACT_EVENT = "nona-rangkai:open-contact";

export function openContact() {
  window.dispatchEvent(new Event(CONTACT_EVENT));
}
