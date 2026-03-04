/**
 * Type definitions for the dev registry.
 *
 * These types are separated from dev-registry.ts so they can be imported
 * into workers code without pulling in Node.js dependencies.
 */

export type WorkerRegistry = Record<string, WorkerDefinition>;

export type WorkerDefinition = {
	protocol: "http" | "https";
	host: string;
	port: number;
	entrypointAddresses: Record<
		"default" | string,
		{ host: string; port: number } | undefined
	>;
	durableObjects: { name: string; className: string }[];
};
