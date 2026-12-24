import { useLingui } from "@lingui/react";
import { LocalizedLink } from "#/libs/i18n";
import { formatDate } from "#/libs/intl";
import type { PostSummary } from "#/server/posts";

export function PostList({ posts }: { posts: readonly PostSummary[] }) {
	const { i18n } = useLingui();

	if (posts.length === 0) {
		return <p className="text-subtle">{i18n._("No posts yet.")}</p>;
	}

	return (
		<ul className="flex flex-col gap-6">
			{posts.map((post) => (
				<li
					key={post.slug}
					lang={post.locale}
					className="border-b border-border pb-6"
				>
					<LocalizedLink
						to={`/posts/${post.slug}`}
						className="text-2xl font-medium hover:text-subtle"
					>
						{post.title}
					</LocalizedLink>
					<p className="mt-1 text-sm text-subtle">
						{formatDate(i18n.locale, post.date)}
						{" · "}
						{post.author.name}
						{post.draft && (
							<span className="ml-2 rounded-full bg-muted px-2 text-foreground">
								{i18n._("Draft")}
							</span>
						)}
					</p>
					{post.summary && <p className="mt-2">{post.summary}</p>}
				</li>
			))}
		</ul>
	);
}
