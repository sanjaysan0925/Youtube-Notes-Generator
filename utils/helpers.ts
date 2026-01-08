
import { NoteData } from "../types";

export const extractVideoId = (url: string): string | null => {
  const regex = /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/i;
  const match = url.match(regex);
  return match ? match[1] : null;
};

export const downloadAsTxt = (notes: NoteData) => {
  let content = `TITLE: ${notes.title}\n\n`;
  content += `SUMMARY:\n${notes.summary}\n\n`;
  content += `KEY TAKEAWAYS:\n${notes.keyTakeaways.map(t => `- ${t}`).join('\n')}\n\n`;
  content += `DETAILED NOTES:\n`;
  notes.detailedNotes.forEach(section => {
    content += `## ${section.heading}\n${section.content}\n\n`;
  });
  content += `CONCLUSION:\n${notes.conclusion}`;

  const blob = new Blob([content], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${notes.title.replace(/\s+/g, '_')}_Notes.txt`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};

export const copyToClipboard = async (notes: NoteData): Promise<boolean> => {
    let content = `${notes.title}\n\nSUMMARY:\n${notes.summary}\n\nKEY TAKEAWAYS:\n${notes.keyTakeaways.map(t => `- ${t}`).join('\n')}\n\n...`;
    try {
        await navigator.clipboard.writeText(content);
        return true;
    } catch {
        return false;
    }
};
