// laziness:starter — the template's starter page. Replace this whole file
// with the site's own home page in the first round (see AGENTS.md).
import type { MessageDescriptor } from "@lingui/core";
import { msg } from "@lingui/core/macro";
import { useLingui } from "@lingui/react";
import { createFileRoute } from "@tanstack/react-router";
import { LazinessMark } from "#/components/LazinessMark";
import { Card } from "#/components/ui";
import { AppLayout } from "#/layouts/AppLayout";
import { canonicalLink, seo } from "#/libs/seo";
import { siteOf } from "#/libs/site-match";

const description = msg({
	id: "Write in the bar under the preview: what the site is and who reads it. I build every page it needs, and this page goes.",
});

const usualPages: { label: MessageDescriptor; path: string }[] = [
	{ label: msg({ id: "Home" }), path: "/" },
	{ label: msg({ id: "About" }), path: "/about" },
	{ label: msg({ id: "Blog" }), path: "/posts" },
	{ label: msg({ id: "A post" }), path: "/posts/…" },
	{ label: msg({ id: "Contact" }), path: "/contact" },
	{ label: msg({ id: "Not found" }), path: "404" },
];

export const Route = createFileRoute("/{-$locale}/")({
	head: ({ match, matches }) => {
		const site = siteOf(matches);
		return {
			meta: seo({
				title: site?.name ?? "",
				description: match.context.i18n._(description),
				path: match.pathname,
			}),
			links: [canonicalLink(match.context.locale, "/")],
		};
	},
	component: Starter,
});

function Starter() {
	const { i18n } = useLingui();

	return (
		<AppLayout>
			<section
				data-starter="laziness:starter"
				className="mx-auto w-full max-w-2xl py-12 text-center"
			>
				<div className="mx-auto grid size-14 place-items-center rounded-2xl bg-primary text-primary-foreground">
					<LazinessMark className="size-8" />
				</div>
				<h1 className="mt-7 text-4xl leading-tight sm:text-5xl">
					{i18n._("Your site starts here.")}{" "}
					<span className="text-subtle">
						{i18n._("Tell me what it is for.")}
					</span>
				</h1>
				<p className="mx-auto mt-5 max-w-xl text-lg text-subtle">
					{i18n._(description)}
				</p>

				<Card className="mt-12 text-left">
					<h2 className="text-base">{i18n._("Pages a content site gets")}</h2>
					<p className="mt-1 text-sm text-subtle">
						{i18n._(
							"Your request decides the final list; these are the usual ones.",
						)}
					</p>
					<ul className="mt-4 grid gap-2 sm:grid-cols-2">
						{usualPages.map((page) => (
							<li
								key={page.path}
								className="flex items-center justify-between gap-3 rounded-field border border-border bg-background px-3.5 py-2.5 text-sm"
							>
								<span>{i18n._(page.label)}</span>
								<code className="font-mono text-xs text-subtle">
									{page.path}
								</code>
							</li>
						))}
					</ul>
					<p className="mt-5 border-t border-border pt-4 font-mono text-xs text-subtle">
						{i18n._("Jamstack site · posts in Markdown, a CMS")}
					</p>
				</Card>
			</section>
		</AppLayout>
	);
}
