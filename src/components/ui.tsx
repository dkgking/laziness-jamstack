import type { PropsWithChildren } from "react";

/** The app's button looks. Add a look here rather than restyling one button. */
const BUTTON_LOOKS = {
	primary: "bg-primary text-primary-foreground hover:brightness-95",
	strong: "bg-foreground text-background hover:opacity-90",
	quiet: "border border-border hover:bg-muted",
} as const;

export type ButtonLook = keyof typeof BUTTON_LOOKS;

/** Classes for a <button> or a LocalizedLink that looks like a button. */
export const buttonClass = (look: ButtonLook = "primary") =>
	`inline-flex h-10 items-center justify-center gap-2 rounded-full px-5 text-sm font-medium disabled:opacity-50 ${BUTTON_LOOKS[look]}`;

/** A white card on the page with a 1px line and round corners. */
export function Card({
	children,
	className = "",
}: PropsWithChildren<{ className?: string }>) {
	return (
		<div
			className={`rounded-card border border-border bg-card p-6 ${className}`}
		>
			{children}
		</div>
	);
}
