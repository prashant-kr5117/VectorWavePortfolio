"use client";

import ErrorRecovery from "@/components/ErrorRecovery";

export default function GlobalError({ error, retry }: { error: unknown; retry: () => void }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, background: "#f2f8f9" }}>
        <title>VectorWave Technologies</title>
        <ErrorRecovery error={error} retry={retry} />
      </body>
    </html>
  );
}
