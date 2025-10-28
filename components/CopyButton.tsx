import { Button, ButtonText } from "@/components/ui/button";
import {
  useToast,
  Toast,
  ToastTitle,
} from "@/components/ui/toast";
import React from "react";
import * as Clipboard from "expo-clipboard";

export function CopyButton({ value }: { value: string }) {
  const toast = useToast();
  const [toastId, setToastId] = React.useState(0);
  const [copied, setCopied] = React.useState(false);

  const handleToast = () => {
    copyToClipboard(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);

    if (!toast.isActive(toastId)) {
      showNewToast();
    }
  };

  const copyToClipboard = async (value: string) => {
    await Clipboard.setStringAsync(value);
  };
  const showNewToast = () => {
    const newId = Math.random();
    setToastId(newId);
    toast.show({
      id: newId,
      placement: "top",
      duration: 3000,
      render: ({ id }) => {
        const uniqueToastId = "toast-" + id;
        return (
          <Toast nativeID={uniqueToastId} action="muted" variant="solid">
            <ToastTitle>Copied</ToastTitle>
          </Toast>
        );
      },
    });
  };
  return (
    <Button
      className="py-2 px-4 my-2"
      onPress={handleToast}
      action={copied ? "positive" : "primary"}
    >
      <ButtonText>{copied ? "✓ Copied!" : "Copy"}</ButtonText>
    </Button>
  );
}
