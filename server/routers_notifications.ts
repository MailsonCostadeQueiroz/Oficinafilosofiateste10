import { protectedProcedure, router } from "./_core/trpc";
import { z } from "zod";

export const notificationsRouter = router({
  // Enviar notificação de feedback para o aluno
  sendFeedbackNotification: protectedProcedure
    .input(z.object({
      studentId: z.number(),
      moment: z.enum(['1', '2', '3', '4']),
      feedback: z.string(),
    }))
    .mutation(async ({ ctx, input }) => {
      if (ctx.user.role !== 'admin') throw new Error('Unauthorized');
      
      const { getStudentByUserId, createEmailNotification } = await import('./db');
      const student = await getStudentByUserId(input.studentId);
      
      if (!student) throw new Error('Student not found');
      
      // Criar notificação de feedback
      await createEmailNotification({
        studentId: student.id,
        type: 'feedback',
        subject: `Feedback do Professor - Momento ${input.moment}`,
        message: input.feedback,
        recipientEmail: student.studentEmail,
        sent: 0,
      });
      
      return { success: true };
    }),

  // Obter preferências de notificação do aluno
  getNotificationPreferences: protectedProcedure
    .query(async ({ ctx }) => {
      const { getStudentByUserId, getNotificationPreferences } = await import('./db');
      const student = await getStudentByUserId(ctx.user.id);
      
      if (!student) throw new Error('Student not found');
      
      const prefs = await getNotificationPreferences(student.id);
      return prefs || {
        feedbackNotifications: 1,
        completionNotifications: 1,
        gradeNotifications: 1,
      };
    }),

  // Atualizar preferências de notificação
  updateNotificationPreferences: protectedProcedure
    .input(z.object({
      feedbackNotifications: z.number().optional(),
      completionNotifications: z.number().optional(),
      gradeNotifications: z.number().optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      const { getStudentByUserId, createOrUpdateNotificationPreferences } = await import('./db');
      const student = await getStudentByUserId(ctx.user.id);
      
      if (!student) throw new Error('Student not found');
      
      return await createOrUpdateNotificationPreferences({
        studentId: student.id,
        feedbackNotifications: input.feedbackNotifications ?? 1,
        completionNotifications: input.completionNotifications ?? 1,
        gradeNotifications: input.gradeNotifications ?? 1,
      });
    }),

  // Obter estatísticas de notificações do aluno
  getNotificationStats: protectedProcedure
    .query(async ({ ctx }) => {
      const { getStudentByUserId, getStudentNotificationStats } = await import('./db');
      const student = await getStudentByUserId(ctx.user.id);
      
      if (!student) throw new Error('Student not found');
      
      return await getStudentNotificationStats(student.id);
    }),
});
