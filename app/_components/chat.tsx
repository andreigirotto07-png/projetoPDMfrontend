"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport, type UIMessage } from "ai";
import { ArrowUp, Sparkles, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useQueryState } from "nuqs";
import { useCallback, useEffect, useMemo, useRef } from "react";
import { useForm } from "react-hook-form";
import { Streamdown } from "streamdown";
import { z } from "zod";

import { Form, FormControl, FormField, FormItem } from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const formSchema = z.object({
  message: z.string().min(1, "Digite uma mensagem"),
});

type FormValues = z.infer<typeof formSchema>;

const suggestions = [
  "Alterar plano de treino",
  "Mudar objetivo",
  "Atualizar meus dados",
];

const messageText = (message: UIMessage) =>
  message.parts
    .map((part) => (part.type === "text" ? part.text : ""))
    .join("");

export function Chat() {
  const pathname = usePathname();
  const isOnboarding = pathname === "/onboarding";
  const [chatOpen, setChatOpen] = useQueryState("chatOpen");
  const [initialMessage] = useQueryState("initialMessage");
  const isOpen = chatOpen === "true";
  const bottomRef = useRef<HTMLDivElement>(null);
  const hasSentInitialMessage = useRef(false);
  const isSendingRef = useRef(false);

  const transport = useMemo(
    () =>
      new DefaultChatTransport({
        api: `${process.env.NEXT_PUBLIC_API_URL}/ai`,
        credentials: "include",
        body: { initialMessage },
      }),
    [initialMessage],
  );

  const { messages, sendMessage, status, error } = useChat({ transport });

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { message: "" },
  });

  const isBusy = status === "submitted" || status === "streaming";

  const send = useCallback(
    async (text: string) => {
      if (isSendingRef.current) {
        return;
      }

      isSendingRef.current = true;

      try {
        await sendMessage({ text });
      } finally {
        isSendingRef.current = false;
      }
    },
    [sendMessage],
  );

  useEffect(() => {
    if (!isOpen || !initialMessage || hasSentInitialMessage.current || status !== "ready") {
      return;
    }

    const storageKey = `fitai-initial-message:${initialMessage}`;

    if (sessionStorage.getItem(storageKey)) {
      hasSentInitialMessage.current = true;
      return;
    }

    hasSentInitialMessage.current = true;
    sessionStorage.setItem(storageKey, "sent");
    void send(initialMessage);
  }, [isOpen, initialMessage, status, send]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length]);

  if (!isOpen) {
    return null;
  }

  const onSubmit = async (values: FormValues) => {
    if (status !== "ready") {
      return;
    }

    await sendMessage({ text: values.message });
    form.reset();
  };

  return (
    <section
      className={
        isOnboarding
          ? "fixed inset-0 z-40 mx-auto flex w-full max-w-md flex-col bg-card"
          : "fixed inset-x-0 bottom-4 z-40 mx-auto flex h-[78vh] w-[calc(100%-1.5rem)] max-w-[28rem] flex-col rounded-3xl border border-border bg-card shadow-2xl"
      }
      aria-label="Chat com o personal trainer"
    >
      <header className="flex items-center gap-3 border-b border-border px-5 py-4">
        <span className="flex size-11 items-center justify-center rounded-full bg-secondary text-primary">
          <Sparkles className="size-5" aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="font-bold text-foreground">Coach AI</p>
          <p className="flex items-center gap-1.5 text-xs text-primary">
            <span className="size-2 rounded-full bg-online" aria-hidden="true" />
            Online
          </p>
        </div>
        {isOnboarding ? null : (
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label="Fechar chat"
            className="text-muted-foreground"
            onClick={() => void setChatOpen(null)}
          >
            <X className="size-5" aria-hidden="true" />
          </Button>
        )}
      </header>

      <div className="flex-1 space-y-3 overflow-y-auto px-5 py-5">
        {isOnboarding && messages.length === 0 ? (
          <div className="space-y-3">
            <div className="w-fit max-w-[85%] rounded-2xl rounded-tl-sm bg-muted px-4 py-3 text-sm text-foreground">
              Bem-vindo ao FIT.AI! 🎉
            </div>
            <div className="w-fit max-w-[85%] rounded-2xl rounded-tl-sm bg-muted px-4 py-3 text-sm text-foreground">
              O app que vai transformar a forma como você treina. Aqui você monta seu
              plano de treino personalizado, acompanha sua evolução com estatísticas
              detalhadas e conta com uma IA disponível 24h para te guiar em cada
              exercício.
            </div>
            <div className="w-fit max-w-[85%] rounded-2xl rounded-tl-sm bg-muted px-4 py-3 text-sm text-foreground">
              Tudo pensado para você alcançar seus objetivos de forma inteligente e
              consistente.
            </div>
            <div className="w-fit max-w-[85%] rounded-2xl rounded-tl-sm bg-muted px-4 py-3 text-sm text-foreground">
              Vamos configurar seu perfil?
            </div>
            <div className="ml-auto w-fit rounded-2xl rounded-br-sm bg-primary px-4 py-3 text-sm font-medium text-on-ink">
              Começar!
            </div>
          </div>
        ) : null}

        {messages.map((message) => {
          const isUser = message.role === "user";
          const text = messageText(message);

          if (!text) {
            return null;
          }

          return (
            <div
              key={message.id}
              className={
                isUser
                  ? "ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-sm bg-primary px-4 py-3 text-sm font-medium text-on-ink"
                  : "w-fit max-w-[85%] rounded-2xl rounded-tl-sm bg-muted px-4 py-3 text-sm text-foreground"
              }
            >
              {isUser ? <p className="whitespace-pre-wrap">{text}</p> : <Streamdown>{text}</Streamdown>}
            </div>
          );
        })}

        {status === "submitted" || status === "streaming" ? (
          <p className="text-sm text-muted-foreground">Digitando...</p>
        ) : null}
        {status === "error" ? (
          <div className="space-y-1">
            <p className="text-sm text-destructive">
              Não foi possível conversar agora. Aguarde um minuto e tente novamente.
            </p>
            {error ? <p className="break-words text-xs text-destructive/80">{error.message}</p> : null}
          </div>
        ) : null}
        <div ref={bottomRef} className="pb-2" />
      </div>

      <div className="flex gap-2 overflow-x-auto px-4 pb-2 [scrollbar-width:none]">
        {suggestions.map((suggestion) => (
          <Button
            key={suggestion}
            type="button"
            variant="ghost"
            className="h-9 shrink-0 rounded-full bg-secondary px-4 text-sm font-medium text-foreground hover:bg-secondary/70"
            disabled={isBusy}
            onClick={() => void send(suggestion)}
          >
            {suggestion}
          </Button>
        ))}
      </div>

      <Form {...form}>
        <form className="flex items-center gap-3 border-t border-border px-4 py-4" onSubmit={form.handleSubmit(onSubmit)}>
          <FormField
            control={form.control}
            name="message"
            render={({ field }) => (
              <FormItem className="min-w-0 flex-1">
                <FormControl>
                  <Input
                    {...field}
                    autoComplete="off"
                    aria-label="Sua mensagem"
                    placeholder="Digite sua mensagem"
                    className="h-12 rounded-full border-none bg-secondary px-5 text-base"
                  />
                </FormControl>
              </FormItem>
            )}
          />
          <Button
            type="submit"
            size="icon"
            aria-label="Enviar mensagem"
            className="size-12 rounded-full"
            disabled={isBusy}
          >
            <ArrowUp className="size-5" aria-hidden="true" />
          </Button>
        </form>
      </Form>
    </section>
  );
}
