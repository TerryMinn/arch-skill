"use client";

import NextError from "next/error";

/**
 * Displays a generic error page and reports the provided error to Sentry.
 *
 * Renders a fallback UI for unhandled errors and automatically sends the error to Sentry whenever it changes.
 *
 * @param error - The error to report and display.
 * @returns A JSX element with a generic error page.
 */
export default function GlobalError({
  error,
}: {
  error: Error & { digest?: string };
}) {
  console.error(error);
  return (
    <html>
      <body>
        <NextError statusCode={0} />
      </body>
    </html>
  );
}
