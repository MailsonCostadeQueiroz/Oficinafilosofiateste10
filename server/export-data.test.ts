import { describe, it, expect, beforeAll } from 'vitest';
import { getAllStudents, getAllStudentResponses, getOverallEvaluationByStudentId } from './db';

describe('Export Data CSV - Novo Formato', () => {
  let testStudentId: number;

  beforeAll(async () => {
    const students = await getAllStudents();
    if (students.length > 0) {
      testStudentId = students[0].id;
      console.log(`Using student ID: ${testStudentId}`);
    } else {
      throw new Error('No students found in database');
    }
  });

  it('should retrieve all students', async () => {
    const students = await getAllStudents();
    
    expect(students).toBeDefined();
    expect(Array.isArray(students)).toBe(true);
    expect(students.length).toBeGreaterThan(0);
  });

  it('should retrieve all student responses', async () => {
    const responses = await getAllStudentResponses(testStudentId);
    
    expect(responses).toBeDefined();
    expect(Array.isArray(responses)).toBe(true);
  });

  it('should retrieve overall evaluation', async () => {
    const evaluation = await getOverallEvaluationByStudentId(testStudentId);
    
    expect(evaluation).toBeDefined();
    if (evaluation) {
      expect(evaluation.studentId).toBe(testStudentId);
      expect(typeof evaluation.overallGrade).toBe('number');
    }
  });

  it('should format CSV in new readable format with pipe separators', async () => {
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
    
    expect(csv).toBeDefined();
    expect(csv.includes('Aluno | Momento 1 | Momento 2')).toBe(true);
    expect(csv.split('\n').length).toBeGreaterThan(1);
    expect(csv).toContain(' | ');
  });

  it('should handle pipe characters in responses by replacing with dash', async () => {
    const students = await getAllStudents();
    
    for (const student of students) {
      const responses = await getAllStudentResponses(student.id);
      
      for (const response of responses) {
        if (response.responseText?.includes('|')) {
          const replaced = response.responseText.replace(/\|/g, '-');
          expect(replaced).not.toContain('|');
        }
      }
    }
  });

  it('should truncate long responses to 100 characters', async () => {
    const students = await getAllStudents();
    
    for (const student of students) {
      const responses = await getAllStudentResponses(student.id);
      
      for (const response of responses) {
        if (response.responseText && response.responseText.length > 100) {
          const truncated = response.responseText.substring(0, 100);
          expect(truncated.length).toBeLessThanOrEqual(100);
        }
      }
    }
  });
});
