import * as cheerio from 'cheerio';

export async function scrapeWikiPage(url: string): Promise<string> {
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5000);

    const response = await fetch(url, {
      signal: controller.signal,
      headers: { 'User-Agent': 'GameGuideAI/1.0' },
    });
    clearTimeout(timeout);

    if (!response.ok) return '';

    const html = await response.text();
    const $ = cheerio.load(html);

    // Remove unwanted elements
    $('nav, .sidebar, .ad, script, style, footer, .toc, .mw-editsection, .navbox, .infobox, .reference, .reflist, #mw-navigation, .noprint').remove();

    // Extract main content
    const selectors = ['.mw-parser-output', '#content', 'article', 'main'];
    let text = '';
    for (const sel of selectors) {
      const content = $(sel).text();
      if (content && content.length > 100) {
        text = content;
        break;
      }
    }

    if (!text) text = $('body').text();

    // Clean and truncate
    text = text.replace(/\s+/g, ' ').trim();
    return text.slice(0, 8000);
  } catch {
    return '';
  }
}
