import Image from "next/image";
import { redirect } from "next/navigation";

import { GoogleSignInButton } from "./_components/google-sign-in-button";
import { BrandLogo } from "../_components/brand-logo";
import { getOptionalUser } from "../_lib/session";

export const instant = false;

export default async function AuthPage() {
  const user = await getOptionalUser();

  if (user) {
    redirect("/");
  }

  return (
    <main className="relative mx-auto flex min-h-screen w-full max-w-md flex-col bg-ink">
      <header className="flex justify-center px-6 pb-6 pt-14">
        <BrandLogo onDark className="text-4xl tracking-[0.12em]" />
      </header>

      <div className="relative min-h-[38vh] flex-1">
        <Image
          src="/login-athlete.png"
          alt="Atleta realizando flexão de braço"
          fill
          priority
          className="object-cover object-top"
          sizes="(max-width: 448px) 100vw, 448px"
        />
      </div>

      <section className="relative z-10 -mt-6 space-y-8 rounded-t-[2rem] bg-primary px-6 pb-8 pt-12 text-center">
        <h1 className="text-[1.7rem] font-extrabold leading-tight text-on-ink">
          O app que vai transformar a forma como você treina.
        </h1>
        <GoogleSignInButton />
        <p className="text-xs text-on-ink/70">
          ©2026 Copyright FIT.AI. Todos os direitos reservados
        </p>
      </section>
    </main>
  );
}
