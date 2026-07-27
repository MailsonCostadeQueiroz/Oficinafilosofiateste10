CREATE TABLE `professors` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`professorName` varchar(255) NOT NULL,
	`professorEmail` varchar(320) NOT NULL,
	`bio` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `professors_id` PRIMARY KEY(`id`),
	CONSTRAINT `professors_userId_unique` UNIQUE(`userId`),
	CONSTRAINT `professors_professorEmail_unique` UNIQUE(`professorEmail`)
);
--> statement-breakpoint
ALTER TABLE `users` MODIFY COLUMN `role` enum('user','admin','professor') NOT NULL DEFAULT 'user';--> statement-breakpoint
ALTER TABLE `professors` ADD CONSTRAINT `professors_userId_users_id_fk` FOREIGN KEY (`userId`) REFERENCES `users`(`id`) ON DELETE cascade ON UPDATE no action;