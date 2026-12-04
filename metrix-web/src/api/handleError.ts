import axios from "axios";
import { toast } from "react-toastify";
import { getTranslation } from "@/store/useLanguageStore";

// NestJS sends `message` as text, or as a list of texts (ValidationPipe).
function getServerMessage(message: unknown): string | null {
  if (typeof message === "string" && message !== "") return message;
  if (Array.isArray(message) && message.length > 0) {
    return message.join("\n");
  }
  return null;
}

export function handleError(error: unknown) {
  const t = getTranslation();

  if (axios.isAxiosError(error)) {
    toast.error(getServerMessage(error.response?.data?.message) ?? t.messages.error, {
      style: { whiteSpace: "pre-line" },
    });
  } else {
    toast.error(t.messages.unexpectedError);
  }
}
