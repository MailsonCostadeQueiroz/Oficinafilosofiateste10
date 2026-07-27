CREATE TABLE `overallEvaluations` (
	`id` int AUTO_INCREMENT NOT NULL,
	`studentId` int NOT NULL,
	`overallGrade` int,
	`overallFeedback` text,
	`evaluatedAt` timestamp DEFAULT (now()),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `overallEvaluations_id` PRIMARY KEY(`id`),
	CONSTRAINT `overallEvaluations_studentId_unique` UNIQUE(`studentId`)
);
--> statement-breakpoint
ALTER TABLE `overallEvaluations` ADD CONSTRAINT `overallEvaluations_studentId_students_id_fk` FOREIGN KEY (`studentId`) REFERENCES `students`(`id`) ON DELETE cascade ON UPDATE no action;