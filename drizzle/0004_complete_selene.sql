CREATE TABLE `professorAccessCodes` (
	`id` int AUTO_INCREMENT NOT NULL,
	`code` varchar(20) NOT NULL,
	`createdBy` int NOT NULL,
	`isActive` int NOT NULL DEFAULT 1,
	`usedBy` int,
	`usedAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `professorAccessCodes_id` PRIMARY KEY(`id`),
	CONSTRAINT `professorAccessCodes_code_unique` UNIQUE(`code`)
);
--> statement-breakpoint
ALTER TABLE `professorAccessCodes` ADD CONSTRAINT `professorAccessCodes_createdBy_users_id_fk` FOREIGN KEY (`createdBy`) REFERENCES `users`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `professorAccessCodes` ADD CONSTRAINT `professorAccessCodes_usedBy_users_id_fk` FOREIGN KEY (`usedBy`) REFERENCES `users`(`id`) ON DELETE set null ON UPDATE no action;