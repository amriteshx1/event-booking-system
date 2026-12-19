ALTER TABLE "bookings" ADD COLUMN "discount_percentage" numeric(5, 2) DEFAULT '0.00' NOT NULL;--> statement-breakpoint
ALTER TABLE "bookings" ADD COLUMN "discounted_unit_price" numeric(10, 2);--> statement-breakpoint
UPDATE "bookings" SET "discounted_unit_price" = "unit_price" WHERE "discounted_unit_price" IS NULL;--> statement-breakpoint
ALTER TABLE "bookings" ALTER COLUMN "discounted_unit_price" SET NOT NULL;--> statement-breakpoint
ALTER TABLE "events" ADD COLUMN "discount_percentage" numeric(5, 2) DEFAULT '0.00' NOT NULL;--> statement-breakpoint
CREATE INDEX "events_discount_percentage_idx" ON "events" USING btree ("discount_percentage");--> statement-breakpoint
CREATE INDEX "events_effective_price_idx" ON "events" USING btree ((round("ticket_price" * (100 - "discount_percentage") / 100.0, 2)));--> statement-breakpoint
ALTER TABLE "bookings" ADD CONSTRAINT "bookings_discount_percentage_range" CHECK ("bookings"."discount_percentage" >= 0 AND "bookings"."discount_percentage" <= 100);--> statement-breakpoint
ALTER TABLE "bookings" ADD CONSTRAINT "bookings_discounted_unit_price_non_negative" CHECK ("bookings"."discounted_unit_price" >= 0);--> statement-breakpoint
ALTER TABLE "events" ADD CONSTRAINT "events_discount_percentage_range" CHECK ("events"."discount_percentage" >= 0 AND "events"."discount_percentage" <= 100);
