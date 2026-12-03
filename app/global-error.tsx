"use client";

export default function GlobalError({ retry }: { error: unknown; retry: () => void }) {
  return (
    <html lang="en">
      <body>
        <main>
          <h1>Temporant is temporarily unavailable</h1>
          <p>Please try again or email inquiries@temporant.com.</p>
          <button type="button" onClick={retry}>Try again</button>
        </main>
      </body>
    </html>
  );
}
