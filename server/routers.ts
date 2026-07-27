import { getSessionCookieOptions } from "./_core/cookies";
import { COOKIE_NAME } from "@shared/const";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router, protectedProcedure } from "./_core/trpc";
import { notificationsRouter } from "./routers_notifications";

import { z } from "zod";

export const appRouter = router({
    // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  notifications: notificationsRouter,

  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  // Routers para a oficina de filosofia
  oficina: router({
    // Gerenciar dados do aluno
    createOrUpdateStudent: protectedProcedure
      .input(z.object({
        studentName: z.string(),
        studentEmail: z.string().email(),
        class: z.string().optional(),
      }))
      .mutation(async ({ ctx, input }) => {
        const { createStudent, getStudentByUserId, createStudentProgress } = await import('./db');
        let student = await getStudentByUserId(ctx.user.id);
        if (!student) {
          await createStudent({
            userId: ctx.user.id,
            studentName: input.studentName,
            studentEmail: input.studentEmail,
            class: input.class,
          });
          student = await getStudentByUserId(ctx.user.id);
          if (student) {
            await createStudentProgress(student.id);
          }
        }
        return student;
      }),

    // Obter todos os alunos
    getAllStudents: protectedProcedure
      .query(async ({ ctx }) => {
        if (ctx.user.role !== 'admin' && ctx.user.role !== 'professor') throw new Error('Unauthorized');
        const { getAllStudents } = await import('./db');
        return await getAllStudents();
      }),

    // Obter dados de um aluno específico
    getStudentData: protectedProcedure
      .input(z.object({
        studentId: z.number(),
      }))
      .query(async ({ ctx, input }) => {
        if (ctx.user.role !== 'admin' && ctx.user.role !== 'professor') throw new Error('Unauthorized');
        const { getStudentById, getAllStudentResponses, getMentalMapsByStudentId, getStudentVideosByStudentId, getStudentProgress, getEvaluationsByStudentId } = await import('./db');
        
        const student = await getStudentById(input.studentId);
        if (!student) throw new Error('Student not found');
        
        const responses = await getAllStudentResponses(input.studentId);
        const mentalMaps = await getMentalMapsByStudentId(input.studentId);
        const videos = await getStudentVideosByStudentId(input.studentId);
        const progress = await getStudentProgress(input.studentId);
        const evaluations = await getEvaluationsByStudentId(input.studentId);
        
        // Retornar dados em formato compatível com ambos os painéis
        return {
          student,
          responses,
          mentalMaps,
          mentalMap: mentalMaps.length > 0 ? mentalMaps[0] : null,
          videos,
          video: videos.length > 0 ? videos[0] : null,
          progress: progress || null,
          evaluations: evaluations || [],
        };
      }),

    // Salvar resposta do aluno
    saveResponse: publicProcedure
      .input(z.object({
        moment: z.enum(['1', '2', '3', '3a', '3b', '3c', '4']),
        responseText: z.string(),
studentName: z.string(),
      }))
      .mutation(async ({ input }) => {
        const { getStudentByName, saveStudentResponse } = await import('./db');
        const student = await getStudentByUserId(ctx.user.id);
        if (!student) throw new Error('Student not found');
        
        return await saveStudentResponse({
          studentId: student.id,
          moment: input.moment,
          responseText: input.responseText,
        });
      }),

    // Salvar mapa mental
    saveMentalMap: publicProcedure
      .input(z.object({
        mapData: z.string(),
studentName: z.string(),
      }))
      .mutation(async ({ input }) => {
        const { getStudentByName, saveStudentResponse } = await import('./db');
        const student = await getStudentByUserId(ctx.user.id);
        if (!student) throw new Error('Student not found');
        
        return await saveMentalMap({
          studentId: student.id,
          mapData: input.mapData,
        });
      }),

    // Salvar vídeo
    saveVideo: publicProcedure
      .input(z.object({
        videoUrl: z.string(),
        videoDuration: z.number().optional(),
studentName: z.string(),
      }))
      .mutation(async ({ input }) => {
        const { getStudentByName, saveStudentResponse } = await import('./db');
        const student = await getStudentByUserId(ctx.user.id);
        if (!student) throw new Error('Student not found');
        
        return await saveStudentVideo({
          studentId: student.id,
          videoUrl: input.videoUrl,
          videoDuration: input.videoDuration,
        });
      }),

    // Atualizar progresso do aluno
    updateProgress: protectedProcedure
      .input(z.object({
        moment1Completed: z.number().optional(),
        moment2Completed: z.number().optional(),
        moment3Completed: z.number().optional(),
        moment4Completed: z.number().optional(),
        padletInteracted: z.number().optional(),
        videoSubmitted: z.number().optional(),
studentName: z.string(),
      }))
       .mutation(async ({ input }) => {
        const { getStudentByName, updateStudentProgress } = await import('./db');
        const student = await getStudentByName(input.studentName);
        if (!student) throw new Error('Student not found');
        
        return await updateStudentProgress(student.id, input);
      }),

    // Salvar avaliação
    saveEvaluation: protectedProcedure
      .input(z.object({
        studentId: z.number(),
        moment: z.enum(['1', '2', '3', '3a', '3b', '3c', '4']),
        grade: z.number().min(0).max(100),
        feedback: z.string().optional(),
      }))
      .mutation(async ({ ctx, input }) => {
        if (ctx.user.role !== 'admin' && ctx.user.role !== 'professor') throw new Error('Unauthorized');
        const { saveEvaluation } = await import('./db');
        return await saveEvaluation({
          studentId: input.studentId,
          moment: input.moment,
          grade: input.grade,
          feedback: input.feedback,
        });
      }),

    // Obter avaliações de um aluno
    getEvaluations: protectedProcedure
      .input(z.object({
        studentId: z.number(),
      }))
      .query(async ({ ctx, input }) => {
        if (ctx.user.role !== 'admin' && ctx.user.role !== 'professor') throw new Error('Unauthorized');
        const { getEvaluationsByStudentId } = await import('./db');
        return await getEvaluationsByStudentId(input.studentId);
      }),

    // Obter mapas mentais de um aluno
    getMentalMaps: protectedProcedure
      .input(z.object({
        studentId: z.number(),
      }))
      .query(async ({ ctx, input }) => {
        if (ctx.user.role !== 'admin' && ctx.user.role !== 'professor') throw new Error('Unauthorized');
        const { getMentalMapsByStudentId } = await import('./db');
        return await getMentalMapsByStudentId(input.studentId);
      }),

    // Obter vídeos de um aluno
    getVideos: protectedProcedure
      .input(z.object({
        studentId: z.number(),
      }))
      .query(async ({ ctx, input }) => {
        if (ctx.user.role !== 'admin' && ctx.user.role !== 'professor') throw new Error('Unauthorized');
        const { getStudentVideosByStudentId } = await import('./db');
        return await getStudentVideosByStudentId(input.studentId);
      }),

    // Gerar certificado em PDF
    generateCertificate: protectedProcedure
      .input(z.object({
        studentId: z.number().optional(),
      }))
      .mutation(async ({ ctx, input }) => {
        const { generateCertificatePDF, generateCertificateFilename } = await import('./certificate');
        const { getStudentByUserId, getStudentById } = await import('./db');
        
        let student;
        if (input.studentId) {
          if (ctx.user.role !== 'admin' && ctx.user.role !== 'professor') throw new Error('Unauthorized');
          student = await getStudentById(input.studentId);
        } else {
          student = await getStudentByUserId(ctx.user.id);
        }
        
        if (!student) throw new Error('Student not found');
        
        const professorName = ctx.user.name ?? 'Professor';
        const pdfBuffer = await generateCertificatePDF({
          studentName: student.studentName,
          studentClass: student.class ?? undefined,
          completionDate: new Date(),
          professorName: professorName,
        });
        
        const filename = generateCertificateFilename(student.studentName, new Date());
        
        return {
          pdf: pdfBuffer.toString('base64'),
          filename: filename,
        };
      }),

    // Avaliacao geral do aluno
    saveOverallEvaluation: protectedProcedure
      .input(z.object({
        studentId: z.number(),
        overallGrade: z.number().min(0).max(100),
        overallFeedback: z.string().optional(),
      }))
      .mutation(async ({ ctx, input }) => {
        if (ctx.user.role !== 'admin' && ctx.user.role !== 'professor') throw new Error('Unauthorized');
        const { saveOverallEvaluation } = await import('./db');
        
        await saveOverallEvaluation({
          studentId: input.studentId,
          overallGrade: input.overallGrade,
          overallFeedback: input.overallFeedback || null,
        });
        
        return { success: true };
      }),

    // Obter avaliacao geral do aluno
    getOverallEvaluation: protectedProcedure
      .input(z.object({
        studentId: z.number(),
      }))
      .query(async ({ ctx, input }) => {
        if (ctx.user.role !== 'admin' && ctx.user.role !== 'professor') throw new Error('Unauthorized');
        const { getOverallEvaluationByStudentId } = await import('./db');
        
        return await getOverallEvaluationByStudentId(input.studentId);
      }),

    // Export de dados em CSV - todas as respostas em uma linha
    exportDataCSV: protectedProcedure
      .query(async ({ ctx }) => {
        if (ctx.user.role !== 'admin' && ctx.user.role !== 'professor') throw new Error('Unauthorized');
        const { getAllStudents, getAllStudentResponses, getOverallEvaluationByStudentId } = await import('./db');
        const students = await getAllStudents();
        
        let csv = 'Aluno | Momento 1 | Momento 2 | Momento 3 | Momento 4 | Nota Geral | Feedback Geral\n';
        
        for (const student of students) {
          const responses = await getAllStudentResponses(student.id);
          const overallEvaluation = await getOverallEvaluationByStudentId(student.id);
          
          const responsesByMoment: { [key: string]: string } = {};
          for (const response of responses) {
            responsesByMoment[response.moment] = response.responseText?.replace(/\|/g, '-').substring(0, 100) || '(sem resposta)';
          }
          
          const row = [
            `${student.studentName}`,
            `${responsesByMoment['1']}`,
            `${responsesByMoment['2']}`,
            `${responsesByMoment['3']}`,
            `${responsesByMoment['4']}`,
            overallEvaluation?.overallGrade || '-',
            `${overallEvaluation?.overallFeedback || ''}`,
          ].join(' | ');
          csv += row + '\n';
        }
        
        return csv;
      }),
  }),

});

export type AppRouter = typeof appRouter;
