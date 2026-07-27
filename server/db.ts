import { drizzle } from "drizzle-orm/mysql2";
import { eq, sql } from "drizzle-orm";
import { InsertUser, users, students, studentResponses, mentalMaps, studentVideos, studentProgress, evaluations, emailNotifications, notificationPreferences, overallEvaluations, InsertStudent, InsertStudentResponse, InsertMentalMap, InsertStudentVideo, InsertEvaluation, InsertStudentProgress, InsertEmailNotification, InsertNotificationPreference, InsertOverallEvaluation } from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    } else {
      // Preserve existing role if not explicitly set
      const existingUser = await db.select().from(users).where(eq(users.openId, user.openId)).limit(1);
      if (existingUser.length > 0 && existingUser[0].role) {
        values.role = existingUser[0].role;
        updateSet.role = existingUser[0].role;
      }
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

/**
 * Funções de query para a oficina de filosofia
 */

export async function createStudent(data: InsertStudent) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const result = await db.insert(students).values(data);
  return result;
}

export async function getStudentByName(studentName: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const result = await db.select().from(students).where(eq(students.studentName, studentName)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function getStudentByUserId(userId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const result = await db.select().from(students).where(eq(students.userId, userId)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function getStudentById(studentId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const result = await db.select().from(students).where(eq(students.id, studentId)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function getAllStudents() {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  return await db.select().from(students);
}

export async function saveStudentResponse(data: InsertStudentResponse) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  // Deletar resposta anterior do mesmo aluno+momento para evitar duplicatas
  if (data.studentId && data.moment) {
    await db.delete(studentResponses)
      .where(
        sql`${studentResponses.studentId} = ${data.studentId} AND ${studentResponses.moment} = ${data.moment}`
      );
  }
  
  return await db.insert(studentResponses).values(data);
}

export async function getStudentResponseByMoment(studentId: number, moment: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const result = await db.select().from(studentResponses)
    .where((t) => eq(t.studentId, studentId) && eq(t.moment, moment as any))
    .limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function saveMentalMap(data: InsertMentalMap) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  return await db.insert(mentalMaps).values(data);
}

export async function getMentalMapByStudentId(studentId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const result = await db.select().from(mentalMaps).where(eq(mentalMaps.studentId, studentId)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function saveStudentVideo(data: InsertStudentVideo) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  return await db.insert(studentVideos).values(data);
}

export async function getStudentVideoByStudentId(studentId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const result = await db.select().from(studentVideos).where(eq(studentVideos.studentId, studentId)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function getStudentProgress(studentId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const result = await db.select().from(studentProgress).where(eq(studentProgress.studentId, studentId)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function updateStudentProgress(studentId: number, updates: Partial<InsertStudentProgress>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  return await db.update(studentProgress).set(updates).where(eq(studentProgress.studentId, studentId));
}

export async function createStudentProgress(studentId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  return await db.insert(studentProgress).values({ studentId });
}

export async function saveEvaluation(data: InsertEvaluation) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  return await db.insert(evaluations).values(data);
}

export async function getEvaluationsByStudentId(studentId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  return await db.select().from(evaluations).where(eq(evaluations.studentId, studentId));
}

export async function getAllStudentResponses(studentId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  // Retornar respostas ordenadas por data de criação (mais recente primeiro)
  return await db.select().from(studentResponses)
    .where(eq(studentResponses.studentId, studentId))
    .orderBy(sql`${studentResponses.createdAt} DESC`);
}

export async function getMentalMapsByStudentId(studentId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  return await db.select().from(mentalMaps).where(eq(mentalMaps.studentId, studentId));
}

export async function getStudentVideosByStudentId(studentId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  return await db.select().from(studentVideos).where(eq(studentVideos.studentId, studentId));
}


// ===== Notificações por Email =====

export async function createEmailNotification(data: InsertEmailNotification) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  return await db.insert(emailNotifications).values(data);
}

export async function getUnsentNotifications() {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  return await db.select().from(emailNotifications).where(eq(emailNotifications.sent, 0));
}

export async function markNotificationAsSent(notificationId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  return await db.update(emailNotifications)
    .set({ sent: 1, sentAt: new Date() })
    .where(eq(emailNotifications.id, notificationId));
}

export async function getNotificationPreferences(studentId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const result = await db.select().from(notificationPreferences).where(eq(notificationPreferences.studentId, studentId)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function createOrUpdateNotificationPreferences(data: InsertNotificationPreference) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  return await db.insert(notificationPreferences).values(data).onDuplicateKeyUpdate({
    set: {
      feedbackNotifications: data.feedbackNotifications,
      completionNotifications: data.completionNotifications,
      gradeNotifications: data.gradeNotifications,
    },
  });
}

export async function getStudentNotificationStats(studentId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const notifications = await db.select().from(emailNotifications).where(eq(emailNotifications.studentId, studentId));
  return {
    total: notifications.length,
    sent: notifications.filter(n => n.sent === 1).length,
    unsent: notifications.filter(n => n.sent === 0).length,
    byType: {
      feedback: notifications.filter(n => n.type === 'feedback').length,
      completion: notifications.filter(n => n.type === 'completion').length,
      grade: notifications.filter(n => n.type === 'grade').length,
    },
  };
}

// ===== Avaliação Geral do Aluno =====

export async function saveOverallEvaluation(data: InsertOverallEvaluation) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  return await db.insert(overallEvaluations).values(data).onDuplicateKeyUpdate({
    set: {
      overallGrade: data.overallGrade,
      overallFeedback: data.overallFeedback,
      evaluatedAt: new Date(),
      updatedAt: new Date(),
    },
  });
}

export async function getOverallEvaluationByStudentId(studentId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const result = await db.select().from(overallEvaluations).where(eq(overallEvaluations.studentId, studentId)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}
