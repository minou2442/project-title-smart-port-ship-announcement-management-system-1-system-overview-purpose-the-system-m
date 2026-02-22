CREATE TABLE `annonce_logs` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`annonce_id` integer,
	`action` text NOT NULL,
	`timestamp` integer,
	FOREIGN KEY (`annonce_id`) REFERENCES `annonces`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `annonces` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`titre` text NOT NULL,
	`description` text,
	`type` text NOT NULL,
	`date_publication` integer,
	`navire_id` integer,
	`user_id` integer,
	`created_at` integer,
	FOREIGN KEY (`navire_id`) REFERENCES `navires`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`user_id`) REFERENCES `utilisateurs`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `navires` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`nom` text NOT NULL,
	`type_navire` text NOT NULL,
	`tonnage` real NOT NULL,
	`date_arrivee` integer,
	`date_depart` integer,
	`port_id` integer,
	`created_at` integer,
	FOREIGN KEY (`port_id`) REFERENCES `ports`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `ports` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`nom` text NOT NULL,
	`ville` text NOT NULL,
	`capacite` integer NOT NULL,
	`statut` text DEFAULT 'actif' NOT NULL,
	`created_at` integer
);
--> statement-breakpoint
CREATE TABLE `utilisateurs` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`nom` text NOT NULL,
	`email` text NOT NULL,
	`password_hash` text NOT NULL,
	`role` text DEFAULT 'agent' NOT NULL,
	`created_at` integer
);
--> statement-breakpoint
CREATE UNIQUE INDEX `utilisateurs_email_unique` ON `utilisateurs` (`email`);