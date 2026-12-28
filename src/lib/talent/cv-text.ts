import "server-only";
import mammoth from "mammoth";
import { extractLinks, extractText, getDocumentProxy } from "unpdf";
import { CV_TYPES } from "./options";

/** Text and links from a PDF or Word file. Text is empty for a scanned CV. */
export async function cvText(data: Buffer, mime: string): Promise<{ text: string; links: string[] }> {
  if (mime === CV_TYPES.docx) {
    const { value } = await mammoth.extractRawText({ buffer: data });
    return { text: value.replace(/\n{2,}/g, "\n").trim(), links: [] };
  }
  const pdf = await getDocumentProxy(new Uint8Array(data));
  if (pdf.numPages > 15) return { text: "", links: [] };
  const { text } = await extractText(pdf, { mergePages: false });
  const { links } = await extractLinks(pdf);
  return { text: text.join("\n").trim(), links: links.flat() };
}
