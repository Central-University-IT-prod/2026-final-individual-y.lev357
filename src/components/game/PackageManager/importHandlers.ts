interface ToastFn {
  (options: {
    title: string;
    description?: string;
    variant?: "destructive";
  }): void;
}

interface ClipboardMessages {
  error: string;
  notSupported: string;
  empty: string;
  readFailed: string;
}

export function handleFileImport(
  event: React.ChangeEvent<HTMLInputElement>,
  processImportedJson: (json: string) => void,
  reset: () => void,
) {
  const file = event.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => processImportedJson(reader.result as string);
  reader.readAsText(file);
  reset();
}

export async function handleClipboardImport(
  toast: ToastFn,
  canUseClipboard: () => boolean,
  processImportedJson: (json: string) => void,
  messages: ClipboardMessages,
) {
  if (!canUseClipboard()) {
    toast({
      title: messages.error,
      description: messages.notSupported,
      variant: "destructive",
    });
    return;
  }

  try {
    const text = await navigator.clipboard.readText();
    if (!text.trim()) {
      toast({
        title: messages.error,
        description: messages.empty,
        variant: "destructive",
      });
      return;
    }
    processImportedJson(text);
  } catch {
    toast({
      title: messages.error,
      description: messages.readFailed,
      variant: "destructive",
    });
  }
}
