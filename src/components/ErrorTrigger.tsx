interface ErrorTriggerProps {
  shouldThrow: boolean;
}

export default function ErrorTrigger({ shouldThrow }: ErrorTriggerProps) {
  if (shouldThrow) {
    throw new Error('Test ErrorBoundary');
  }

  return null;
}
