import { int, mysqlEnum, mysqlTable, text, timestamp, varchar } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = mysqlTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: int("id").autoincrement().primaryKey(),
  /** Manus OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin", "professor"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/**
 * Tabela de alunos (extensão da tabela users com dados específicos da oficina)
 */
export const students = mysqlTable("students", {
  id: int("id").autoincrement().primaryKey(),
    userId: int("userId").references(() => users.id, { onDelete: "cascade" }), // Removemos o notNull
  studentName: varchar("studentName", { length: 255 }).notNull(),
  studentEmail: varchar("studentEmail", { length: 320 }).notNull(),
  class: varchar("class", { length: 100 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Student = typeof students.$inferSelect;
export type InsertStudent = typeof students.$inferInsert;

/**
 * Tabela de respostas dos alunos em cada momento
 */
export const studentResponses = mysqlTable("studentResponses", {
  id: int("id").autoincrement().primaryKey(),
  studentId: int("studentId").notNull().references(() => students.id, { onDelete: "cascade" }),
  moment: mysqlEnum("moment", ["1", "2", "3", "3a", "3b", "3c", "4"]).notNull(), // 1-4 momentos + sub-momentos do 3
  responseText: text("responseText"), // Resposta em texto
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type StudentResponse = typeof studentResponses.$inferSelect;
export type InsertStudentResponse = typeof studentResponses.$inferInsert;

/**
 * Tabela de mapas mentais (4º momento)
 */
export const mentalMaps = mysqlTable("mentalMaps", {
  id: int("id").autoincrement().primaryKey(),
  studentId: int("studentId").notNull().references(() => students.id, { onDelete: "cascade" }),
  mapData: text("mapData"), // JSON com dados do mapa (blocos, textos, setas)
  mapImageUrl: varchar("mapImageUrl", { length: 512 }), // URL da imagem/PDF do mapa
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type MentalMap = typeof mentalMaps.$inferSelect;
export type InsertMentalMap = typeof mentalMaps.$inferInsert;

/**
 * Tabela de vídeos dos alunos
 */
export const studentVideos = mysqlTable("studentVideos", {
  id: int("id").autoincrement().primaryKey(),
  studentId: int("studentId").notNull().references(() => students.id, { onDelete: "cascade" }),
  videoUrl: varchar("videoUrl", { length: 512 }).notNull(), // URL do vídeo no S3
  videoDuration: int("videoDuration"), // Duração em segundos
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type StudentVideo = typeof studentVideos.$inferSelect;
export type InsertStudentVideo = typeof studentVideos.$inferInsert;

/**
 * Tabela de avaliações do professor
 */
export const evaluations = mysqlTable("evaluations", {
  id: int("id").autoincrement().primaryKey(),
  studentId: int("studentId").notNull().references(() => students.id, { onDelete: "cascade" }),
  moment: mysqlEnum("moment", ["1", "2", "3", "3a", "3b", "3c", "4"]).notNull(),
  grade: int("grade"), // Nota (0-100)
  feedback: text("feedback"), // Comentário do professor
  evaluatedAt: timestamp("evaluatedAt").defaultNow(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Evaluation = typeof evaluations.$inferSelect;
export type InsertEvaluation = typeof evaluations.$inferInsert;

/**
 * Tabela de progresso do aluno na oficina
 */
export const studentProgress = mysqlTable("studentProgress", {
  id: int("id").autoincrement().primaryKey(),
  studentId: int("studentId").notNull().unique().references(() => students.id, { onDelete: "cascade" }),
  moment1Completed: int("moment1Completed").default(0).notNull(), // 0 ou 1
  moment2Completed: int("moment2Completed").default(0).notNull(),
  moment3Completed: int("moment3Completed").default(0).notNull(),
  moment4Completed: int("moment4Completed").default(0).notNull(),
  padletInteracted: int("padletInteracted").default(0).notNull(),
  videoSubmitted: int("videoSubmitted").default(0).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type StudentProgress = typeof studentProgress.$inferSelect;
export type InsertStudentProgress = typeof studentProgress.$inferInsert;

/**
 * Tabela de notificações por email
 */
export const emailNotifications = mysqlTable("emailNotifications", {
  id: int("id").autoincrement().primaryKey(),
  studentId: int("studentId").notNull().references(() => students.id, { onDelete: "cascade" }),
  type: mysqlEnum("type", ["feedback", "completion", "grade"]).notNull(),
  subject: varchar("subject", { length: 255 }).notNull(),
  message: text("message").notNull(),
  recipientEmail: varchar("recipientEmail", { length: 320 }).notNull(),
  sent: int("sent").default(0).notNull(),
  sentAt: timestamp("sentAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type EmailNotification = typeof emailNotifications.$inferSelect;
export type InsertEmailNotification = typeof emailNotifications.$inferInsert;

/**
 * Tabela de preferências de notificações do aluno
 */
export const notificationPreferences = mysqlTable("notificationPreferences", {
  id: int("id").autoincrement().primaryKey(),
  studentId: int("studentId").notNull().unique().references(() => students.id, { onDelete: "cascade" }),
  feedbackNotifications: int("feedbackNotifications").default(1).notNull(),
  completionNotifications: int("completionNotifications").default(1).notNull(),
  gradeNotifications: int("gradeNotifications").default(1).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type NotificationPreference = typeof notificationPreferences.$inferSelect;
export type InsertNotificationPreference = typeof notificationPreferences.$inferInsert;

/**
 * Tabela de professores
 */
export const professors = mysqlTable("professors", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull().unique().references(() => users.id, { onDelete: "cascade" }),
  professorName: varchar("professorName", { length: 255 }).notNull(),
  professorEmail: varchar("professorEmail", { length: 320 }).notNull().unique(),
  bio: text("bio"), // Biografia ou descrição do professor
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Professor = typeof professors.$inferSelect;
export type InsertProfessor = typeof professors.$inferInsert;

/**
 * Tabela de códigos de acesso para professor
 */
export const professorAccessCodes = mysqlTable("professorAccessCodes", {
  id: int("id").autoincrement().primaryKey(),
  code: varchar("code", { length: 20 }).notNull().unique(),
  createdBy: int("createdBy").notNull().references(() => users.id, { onDelete: "cascade" }),
  isActive: int("isActive").default(1).notNull(),
  usedBy: int("usedBy").references(() => users.id, { onDelete: "set null" }),
  usedAt: timestamp("usedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type ProfessorAccessCode = typeof professorAccessCodes.$inferSelect;
export type InsertProfessorAccessCode = typeof professorAccessCodes.$inferInsert;

/**
 * Tabela de avaliação geral do aluno
 */
export const overallEvaluations = mysqlTable("overallEvaluations", {
  id: int("id").autoincrement().primaryKey(),
  studentId: int("studentId").notNull().unique().references(() => students.id, { onDelete: "cascade" }),
  overallGrade: int("overallGrade"), // Nota geral (0-100)
  overallFeedback: text("overallFeedback"), // Comentário geral do professor
  evaluatedAt: timestamp("evaluatedAt").defaultNow(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type OverallEvaluation = typeof overallEvaluations.$inferSelect;
export type InsertOverallEvaluation = typeof overallEvaluations.$inferInsert;
