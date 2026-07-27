import { PDFDocument, rgb } from 'pdf-lib';

export interface CertificateData {
  studentName: string;
  studentClass?: string;
  completionDate: Date;
  professorName?: string;
}

/**
 * Gera um certificado em PDF para um aluno que completou a oficina
 * Usa o modelo PDF como template e adiciona apenas o nome do aluno
 */
export async function generateCertificatePDF(data: CertificateData): Promise<Buffer> {
  try {
    // URL do certificado modelo no S3
    const certificateUrl = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663280587102/bqgtFsXLH77kVoCKmREdQf/certificadofinal_5e0dc65a.pdf';
    
    // Fazer download do PDF modelo
    const response = await fetch(certificateUrl);
    if (!response.ok) {
      throw new Error(`Falha ao baixar certificado modelo: ${response.statusText}`);
    }
    
    const templateBytes = await response.arrayBuffer();
    
    // Carregar o documento PDF
    const pdfDoc = await PDFDocument.load(templateBytes);
    const page = pdfDoc.getPage(0);
    
    const { width, height } = page.getSize();
    
    // Cor para o nome (azul escuro)
    const darkBlue = rgb(2/255, 62/255, 90/255); // #023e5a
    
    // Preparar informações do certificado
    const studentName = data.studentName;
    
    // Adicionar nome do aluno centralizado no certificado
    // Posição aproximada no centro do certificado
    const nameSize = 32;
    const nameWidth = studentName.length * 6.5; // Aproximação para pdf-lib
    const nameX = width / 2 - nameWidth / 2;
    const nameY = height / 2 + 40; // Posição central vertical
    
    page.drawText(studentName.toUpperCase(), {
      x: nameX,
      y: nameY,
      size: nameSize,
      color: darkBlue,
      font: undefined,
    });
    
    // Salvar PDF em buffer
    const pdfBytes = await pdfDoc.save();
    return Buffer.from(pdfBytes);
  } catch (error) {
    console.error('Erro ao gerar certificado PDF:', error);
    throw new Error('Falha ao gerar certificado');
  }
}

/**
 * Gera um nome de arquivo para o certificado
 */
export function generateCertificateFilename(studentName: string, date: Date): string {
  const sanitizedName = studentName
    .toLowerCase()
    .replace(/\s+/g, '_')
    .replace(/[^\w_]/g, '');
  
  const dateStr = date.toISOString().split('T')[0];
  return `certificado_${sanitizedName}_${dateStr}.pdf`;
}
