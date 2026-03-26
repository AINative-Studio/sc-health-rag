interface Chunk {
  content: string;
  index: number;
  section_title: string;
  char_start: number;
  char_end: number;
}

const CHUNK_SIZE = 500; // target tokens (approx 4 chars per token)
const CHUNK_OVERLAP = 50;
const CHARS_PER_TOKEN = 4;

export function chunkText(text: string, title?: string): Chunk[] {
  const chunks: Chunk[] = [];
  const maxChars = CHUNK_SIZE * CHARS_PER_TOKEN;
  const overlapChars = CHUNK_OVERLAP * CHARS_PER_TOKEN;

  // Split by sections (headings)
  const sections = splitBySections(text);

  let chunkIndex = 0;

  for (const section of sections) {
    const sectionTitle = section.title || title || "Untitled";
    const sectionText = section.content.trim();

    if (!sectionText) continue;

    // If section fits in one chunk, use it directly
    if (sectionText.length <= maxChars) {
      chunks.push({
        content: sectionText,
        index: chunkIndex++,
        section_title: sectionTitle,
        char_start: section.start,
        char_end: section.start + sectionText.length,
      });
      continue;
    }

    // Split large sections into overlapping chunks at paragraph boundaries
    const paragraphs = sectionText.split(/\n\n+/);
    let currentChunk = "";
    let currentStart = section.start;

    for (const paragraph of paragraphs) {
      if (
        currentChunk.length + paragraph.length + 2 > maxChars &&
        currentChunk.length > 0
      ) {
        chunks.push({
          content: currentChunk.trim(),
          index: chunkIndex++,
          section_title: sectionTitle,
          char_start: currentStart,
          char_end: currentStart + currentChunk.length,
        });

        // Keep overlap from end of previous chunk
        const overlapText = currentChunk.slice(-overlapChars);
        currentStart = currentStart + currentChunk.length - overlapChars;
        currentChunk = overlapText + "\n\n" + paragraph;
      } else {
        if (currentChunk) {
          currentChunk += "\n\n" + paragraph;
        } else {
          currentChunk = paragraph;
        }
      }
    }

    // Don't forget the last chunk
    if (currentChunk.trim()) {
      chunks.push({
        content: currentChunk.trim(),
        index: chunkIndex++,
        section_title: sectionTitle,
        char_start: currentStart,
        char_end: currentStart + currentChunk.length,
      });
    }
  }

  return chunks;
}

interface Section {
  title: string;
  content: string;
  start: number;
}

function splitBySections(text: string): Section[] {
  const sections: Section[] = [];
  const headingRegex = /^(#{1,3})\s+(.+)$/gm;
  let lastIndex = 0;
  let lastTitle = "";
  let match;

  while ((match = headingRegex.exec(text)) !== null) {
    // Capture content before this heading
    if (match.index > lastIndex) {
      const content = text.slice(lastIndex, match.index);
      if (content.trim()) {
        sections.push({
          title: lastTitle,
          content: content,
          start: lastIndex,
        });
      }
    }
    lastTitle = match[2];
    lastIndex = match.index;
  }

  // Capture remaining content
  if (lastIndex < text.length) {
    sections.push({
      title: lastTitle,
      content: text.slice(lastIndex),
      start: lastIndex,
    });
  }

  // If no sections were found, treat the whole text as one section
  if (sections.length === 0) {
    sections.push({
      title: "",
      content: text,
      start: 0,
    });
  }

  return sections;
}
