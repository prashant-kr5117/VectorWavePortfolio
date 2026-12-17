"use client";

import ErrorRecovery from "@/components/ErrorRecovery";

export default function Error({ error, retry }: { error: unknown; retry: () => void }) {
  return <ErrorRecovery error={error} retry={retry} />;
}
