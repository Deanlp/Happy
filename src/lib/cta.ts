import { business } from "./business";

export interface BookingContext {
  appliance?: string;
  suburb?: string;
}

/** Set to true in the pull request that builds the booking page (#14). */
const BOOKING_PAGE_READY = false;
const BOOKING_PATH = "/book/";

/** Where Book buttons point: the booking page once it exists, otherwise the appliance-care page quote form. */
export function bookHref(ctx: BookingContext = {}): string {
  if (!BOOKING_PAGE_READY) return "/appliance-care/#contact";
  const params = new URLSearchParams();
  if (ctx.appliance) params.set("appliance", ctx.appliance);
  if (ctx.suburb) params.set("suburb", ctx.suburb);
  const query = params.toString();
  return query ? `${BOOKING_PATH}?${query}` : BOOKING_PATH;
}

/** Prefilled WhatsApp text that carries the page context, e.g. "Hi Happy Appliances, I need help with my oven in Claremont." */
export function whatsappMessage(ctx: { appliance?: string; suburb?: string } = {}): string {
  const what = ctx.appliance ? `my ${ctx.appliance}` : "an appliance";
  const where = ctx.suburb ? ` in ${ctx.suburb}` : "";
  return `Hi ${business.tradingName}, I need help with ${what}${where}.`;
}
