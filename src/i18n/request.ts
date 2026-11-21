import { getRequestConfig } from "next-intl/server";

// Single locale, no routing: the site is written for a US audience.
export default getRequestConfig(async () => {
  const locale = "en";
  return {
    locale,
    messages: (await import(`../../messages/${locale}.json`)).default,
  };
});
