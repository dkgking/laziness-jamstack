import { notFound } from "@tanstack/react-router";
import { createMiddleware } from "@tanstack/react-start";
import { staticFunctionMiddleware } from "@tanstack/start-static-server-functions";

/**
 * In the browser of a static site a call reads the JSON the build saved for
 * it; an item the build never saw (an unknown slug) has none, and the host
 * answers with its 404 page, which does not parse as JSON. That is a page not
 * found, not a failure of the page.
 */
const missingAsNotFound = createMiddleware({ type: "function" }).client(
	async ({ next }) => {
		try {
			return await next();
		} catch (error) {
			const readSavedJson =
				process.env.NODE_ENV === "production" &&
				typeof document !== "undefined";
			if (readSavedJson && error instanceof SyntaxError) {
				throw notFound();
			}
			throw error;
		}
	},
);

// Every server function runs at build time and is saved as JSON next to the
// pages, so a static host serves it (no /_serverFn requests). Put it LAST in
// each server function's middleware list.
export const staticMiddleware = [missingAsNotFound, staticFunctionMiddleware];
