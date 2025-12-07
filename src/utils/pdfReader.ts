import { PDFParse } from 'pdf-parse'

PDFParse.setWorker(
  'https://cdn.jsdelivr.net/npm/pdf-parse@latest/dist/pdf-parse/web/pdf.worker.mjs'
)

export async function extractTextFromPDF(pdfUrl: string): Promise<string> {
  try {
    const response = await fetch(pdfUrl)
    const arrayBuffer = await response.arrayBuffer()

    const pdfParse = new PDFParse({ data: arrayBuffer })
    const textResult = await pdfParse.getText()
    return textResult.text
  } catch (error) {
    console.error(error)
    throw new Error('Failed to read PDF file')
  }
}
