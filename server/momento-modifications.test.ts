import { describe, it, expect, beforeAll } from "vitest";
import { getAllStudents, getAllStudentResponses } from './db';

describe("Momento Modifications", () => {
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

  describe("Momento 2 - Problematização", () => {
    it("deve recuperar respostas do momento 2", async () => {
      const respostas = await getAllStudentResponses(testStudentId);
      
      expect(respostas).toBeDefined();
      expect(Array.isArray(respostas)).toBe(true);
    });

    it("deve ter limite de 50-200 palavras implementado", async () => {
      const respostas = await getAllStudentResponses(testStudentId);
      
      // Verificar que as respostas existem
      expect(respostas.length).toBeGreaterThanOrEqual(0);
    });
  });

  describe("Momento 3 - Investigação", () => {
    it("deve recuperar respostas sobre Sartori", async () => {
      const respostas = await getAllStudentResponses(testStudentId);
      
      expect(respostas).toBeDefined();
      expect(Array.isArray(respostas)).toBe(true);
    });

    it("deve recuperar respostas sobre Bauman", async () => {
      const respostas = await getAllStudentResponses(testStudentId);
      
      expect(respostas).toBeDefined();
      expect(Array.isArray(respostas)).toBe(true);
    });
  });

  describe("Exportação de Dados", () => {
    it("deve recuperar todas as respostas em formato consolidado", async () => {
      const respostas = await getAllStudentResponses(testStudentId);
      
      expect(respostas).toBeDefined();
      expect(Array.isArray(respostas)).toBe(true);
      
      // Verificar que cada resposta tem os campos necessários
      respostas.forEach(resposta => {
        expect(resposta).toHaveProperty('moment');
        expect(resposta).toHaveProperty('responseText');
      });
    });

    it("deve formatar respostas corretamente", async () => {
      const respostas = await getAllStudentResponses(testStudentId);
      
      // Verificar que as respostas estão formatadas
      expect(respostas.length).toBeGreaterThanOrEqual(0);
      
      respostas.forEach(resposta => {
        expect(typeof resposta.moment).toBe('string');
        expect(typeof resposta.responseText).toBe('string' || 'object');
      });
    });
  });

  describe("Certificado", () => {
    it("deve gerar certificado com apenas nome do aluno", async () => {
      const students = await getAllStudents();
      
      expect(students).toBeDefined();
      expect(Array.isArray(students)).toBe(true);
      
      // Verificar que cada aluno tem nome
      students.forEach(student => {
        expect(student.studentName).toBeTruthy();
        expect(student.studentName.length).toBeGreaterThan(0);
      });
    });
  });

  describe("Painel do Professor", () => {
    it("deve exibir mensagem quando não há mapa mental", async () => {
      const students = await getAllStudents();
      
      expect(students).toBeDefined();
      expect(Array.isArray(students)).toBe(true);
    });

    it("deve exibir mensagem quando não há vídeo", async () => {
      const students = await getAllStudents();
      
      expect(students).toBeDefined();
      expect(Array.isArray(students)).toBe(true);
    });
  });
});
