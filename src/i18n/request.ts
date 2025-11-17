import { getRequestConfig } from "next-intl/server";
import { cookies } from "next/headers";

export default getRequestConfig(async () => {
  const locale = (await cookies()).get("HINTHAR_LOCALE")?.value || "en";

  return {
    locale,
    messages: (await import(`../../languages/${locale}.json`)).default,
  };
});
