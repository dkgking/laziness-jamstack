/** The Laziness mark (an "l" and a spark), drawn in the current text colour. */
export function LazinessMark({ className = "size-4" }: { className?: string }) {
	return (
		<svg
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth="2"
			strokeLinecap="round"
			strokeLinejoin="round"
			aria-hidden="true"
			className={className}
		>
			<path d="M8.5 4.5v13a2.5 2.5 0 0 0 2.5 2.5h6.5" />
			<path
				d="M17 4c.45 2.3 1.2 3.05 3.5 3.5-2.3.45-3.05 1.2-3.5 3.5-.45-2.3-1.2-3.05-3.5-3.5 2.3-.45 3.05-1.2 3.5-3.5z"
				fill="currentColor"
				stroke="none"
			/>
		</svg>
	);
}
