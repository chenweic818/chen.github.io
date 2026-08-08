/**
 * @license
 * Apache-2.0
 * Sanitizer & Message Content Parser
 */

export function sanitizeText(text: string): string {
  if (!text) return '';
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

/**
 * Parses raw string with bullet lists (- item or * item) into clean HTML structure
 * Maintains indentation and list styling across devices.
 */
export function parseMessageContent(rawText: string): string {
  if (!rawText) return '';

  const lines = rawText.split('\n');
  let resultHtml = '';
  let inList = false;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const trimmed = line.trim();
    const isBullet = /^[-*]\s+/.test(trimmed);

    if (isBullet) {
      const listContent = trimmed.replace(/^[-*]\s+/, '');
      if (!inList) {
        inList = true;
        resultHtml += '<ul class="custom-bullet-list my-2 space-y-1.5 pl-5 list-none">';
      }
      resultHtml += `<li class="relative pl-4 text-sm leading-relaxed before:content-['•'] before:absolute before:left-0 before:text-amber-400 before:font-bold">${sanitizeText(
        listContent
      )}</li>`;
    } else {
      if (inList) {
        inList = false;
        resultHtml += '</ul>';
      }
      if (trimmed.length > 0) {
        resultHtml += `<p class="mb-2 text-sm leading-relaxed">${sanitizeText(trimmed)}</p>`;
      } else {
        resultHtml += '<div class="h-2"></div>';
      }
    }
  }

  if (inList) {
    resultHtml += '</ul>';
  }

  return resultHtml;
}

/**
 * Extracts tags from text (e.g., #tag or key phrases)
 */
export function extractKeywords(text: string): string[] {
  if (!text) return [];
  // Match hashtag words or common terms
  const hashtags = text.match(/#[\w\u4e00-\u9fa5]+/g) || [];
  const cleanTags = hashtags.map((t) => t.replace('#', ''));
  return Array.from(new Set(cleanTags));
}
