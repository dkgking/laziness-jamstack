import { useLingui } from "@lingui/react";
import { useMatch } from "@tanstack/react-router";
import type { PropsWithChildren } from "react";
import { LazinessMark } from "#/components/LazinessMark";
import { type Locale, LocalizedLink, locales, useLocale } from "#/libs/i18n";
import { routePath } from "#/libs/rewrite";
import { MADE_WITH_LAZINESS } from "#/libs/site";

const LAZINESS_URL = "https://laziness.ai";

export function AppLayout({ children }: PropsWithChildren) {
	const { i18n } = useLingui();
	// content/settings/site.yaml, loaded by the locale route; absent on the
	// root's not-found page (an unknown locale), which then shows no name and
	// no links.
	const site = useMatch({
		from: "/{-$locale}",
		shouldThrow: false,
		select: (match) => match.loaderData,
	});

	return (
		<div className="flex min-h-screen flex-col">
			<header className="border-b border-border">
				<div className="mx-auto flex h-16 w-full max-w-5xl items-center justify-between gap-4 px-4">
					{site ? (
						<LocalizedLink to="/" className="font-medium">
							{site.name}
						</LocalizedLink>
					) : (
						<span />
					)}
					<div className="flex items-center gap-2">
						<nav className="flex items-center gap-1 text-sm">
							{site?.nav.map((item) => (
								<LocalizedLink
									key={item.to}
									to={item.to}
									className="rounded-full px-3 py-1.5 hover:text-foreground"
									activeProps={{ className: "bg-muted text-foreground" }}
									inactiveProps={{ className: "text-subtle" }}
									activeOptions={{ exact: item.to === "/" }}
								>
									{item.label}
								</LocalizedLink>
							))}
						</nav>
						{locales.length > 1 && <LanguageSwitcher />}
					</div>
				</div>
			</header>

			<main className="mx-auto flex w-full max-w-5xl flex-1 flex-col px-4 py-10">
				{children}
			</main>

			<footer className="border-t border-border">
				<div className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-6 text-sm text-subtle">
					<div className="flex flex-wrap items-center gap-x-4 gap-y-2">
						{site && <span>{site.name}</span>}
						{site?.footer_links.map((item) => (
							<LocalizedLink
								key={item.to}
								to={item.to}
								className="hover:text-foreground"
							>
								{item.label}
							</LocalizedLink>
						))}
						{site?.footer_note && <span>{site.footer_note}</span>}
					</div>
					{MADE_WITH_LAZINESS && (
						<a
							href={LAZINESS_URL}
							className="inline-flex items-center gap-1.5 hover:text-foreground"
						>
							<LazinessMark className="size-4 text-foreground" />
							{i18n._("Made with Laziness")}
						</a>
					)}
				</div>
			</footer>
		</div>
	);
}

/** Shown once the site has a second locale (see .claude/skills/add-locale). */
function LanguageSwitcher() {
	const { i18n } = useLingui();
	const { currentLocale, switchLocale } = useLocale();

	return (
		<label className="flex items-center gap-2 text-sm">
			<span className="sr-only">{i18n._("Language")}</span>
			<select
				value={currentLocale}
				// From the page's route, not its address: a section may read
				// differently in each language (src/libs/rewrite.ts).
				onChange={(event) =>
					switchLocale(
						event.target.value as Locale,
						routePath(window.location.pathname),
					)
				}
			>
				{locales.map((locale) => (
					<option key={locale.code} value={locale.code}>
						{locale.nativeName}
					</option>
				))}
			</select>
		</label>
	);
}
