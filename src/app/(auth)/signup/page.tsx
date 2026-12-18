import type { Metadata } from "next";
import Link from "next/link";
import { AuthForm } from "@/components/AuthForm";
import { LocaleSwitcher } from "@/components/LocaleSwitcher";
import { getDictionary, getLocale } from "@/lib/i18n/server";
import { buildPageMetadata } from "@/lib/seo/urls";
import { redirect } from "next/navigation";
import { accountEnabled } from "@/lib/auth/account";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = await getDictionary(locale);
  return buildPageMetadata({ path: "/signup", locale, seo: t.seo.pages.signup });
}

export default async function SignupPage() {
  // Compte commun getRIDA : la création de compte se fait sur compte.getrida.com.
  if (accountEnabled()) redirect("/auth/start?signup=1");
  const t = await getDictionary();
  return (
    <main className="flex flex-1 items-center justify-center p-4">
      <div className="w-full max-w-sm rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <div className="mb-6 text-center">
          <Link
            href="/"
            className="text-2xl font-semibold tracking-tight transition hover:text-indigo-600 dark:hover:text-indigo-400"
          >
            {t.common.appName}
          </Link>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">{t.auth.signupSubtitle}</p>
        </div>
        <AuthForm mode="signup" />
        <div className="mt-6 flex items-center justify-between gap-3">
          <Link href="/" className="text-sm font-medium text-indigo-600 hover:underline">
            ← {t.auth.backHome}
          </Link>
          <LocaleSwitcher />
        </div>
      </div>
    </main>
  );
}
