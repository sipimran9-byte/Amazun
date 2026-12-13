CREATE TABLE "catalog_products" (
	"id" text PRIMARY KEY,
	"details" jsonb,
	"deleted" boolean DEFAULT false NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "catalog_stores" (
	"id" text PRIMARY KEY,
	"details" jsonb NOT NULL
);
