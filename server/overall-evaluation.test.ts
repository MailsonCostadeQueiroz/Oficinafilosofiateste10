import { describe, it, expect, beforeAll } from 'vitest';
import { saveOverallEvaluation, getOverallEvaluationByStudentId, getAllStudents } from './db';

describe('Overall Evaluation', () => {
  let testStudentId: number;

  beforeAll(async () => {
    // Usar um aluno real do banco de dados
    const students = await getAllStudents();
    if (students.length > 0) {
      testStudentId = students[0].id;
      console.log(`Using student ID: ${testStudentId}`);
    } else {
      throw new Error('No students found in database');
    }
  });

  it('should save overall evaluation', async () => {
    const result = await saveOverallEvaluation({
      studentId: testStudentId,
      overallGrade: 85,
      overallFeedback: 'Excelente desempenho em todos os momentos',
    });

    expect(result).toBeDefined();
  });

  it('should retrieve overall evaluation by student id', async () => {
    const evaluation = await getOverallEvaluationByStudentId(testStudentId);

    expect(evaluation).toBeDefined();
    expect(evaluation?.studentId).toBe(testStudentId);
    expect(evaluation?.overallGrade).toBe(85);
    expect(evaluation?.overallFeedback).toContain('Excelente');
  });

  it('should update overall evaluation', async () => {
    await saveOverallEvaluation({
      studentId: testStudentId,
      overallGrade: 90,
      overallFeedback: 'Desempenho ainda melhor após revisão',
    });

    const evaluation = await getOverallEvaluationByStudentId(testStudentId);

    expect(evaluation?.overallGrade).toBe(90);
    expect(evaluation?.overallFeedback).toContain('ainda melhor');
  });

  it('should handle null feedback', async () => {
    await saveOverallEvaluation({
      studentId: testStudentId,
      overallGrade: 75,
      overallFeedback: null,
    });

    const evaluation = await getOverallEvaluationByStudentId(testStudentId);

    expect(evaluation?.overallGrade).toBe(75);
    expect(evaluation?.overallFeedback).toBeNull();
  });

  it('should preserve student id in evaluation', async () => {
    const evaluation = await getOverallEvaluationByStudentId(testStudentId);

    expect(evaluation?.studentId).toBe(testStudentId);
    expect(evaluation?.id).toBeDefined();
    expect(evaluation?.createdAt).toBeDefined();
    expect(evaluation?.updatedAt).toBeDefined();
  });
});
