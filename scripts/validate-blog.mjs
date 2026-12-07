import assert from 'node:assert/strict';
import { readFile, readdir, stat } from 'node:fs/promises';
import { resolve, join } from 'node:path';

const root = process.cwd();
const read = file => readFile(resolve(root, file), 'utf8');
const directory = 'src/content/blog';
const files = (await readdir(directory)).filter(file => file.endsWith('.md'));
const entries = await Promise.all(files.map(async file => {
  const raw = await read(join(directory, file));
  const [, frontmatter, body] = raw.match(/^---\n([\s\S]*?)\n---\n\n([\s\S]*)$/) ?? [];
  assert(frontmatter && body, `Invalid Markdown entry: ${file}`);
  return { metadata: JSON.parse(frontmatter), body: body.trimEnd() };
}));
entries.sort((a, b) => a.metadata.order - b.metadata.order);
const originalArticleCount = 21;
assert(entries.length >= originalArticleCount, 'The original archive must remain intact');
const entriesBySlug = new Map(entries.map(entry => [entry.metadata.slug, entry]));
assert.equal(entriesBySlug.size, entries.length, 'Duplicate article slugs');

// Optional editorial projection comparison; no private evidence is imported by this script.
if (process.argv[2]) {
  const source = JSON.parse(await readFile(process.argv[2], 'utf8'));
  const series = JSON.parse(await read('src/data/blog-series.json'));
  const { posts, ...expectedSeries } = source;
  assert.deepEqual(series, expectedSeries);
  assert.equal(posts.length, originalArticleCount);
  for (const original of posts) {
    const entry = entriesBySlug.get(original.slug);
    assert(entry, `Missing source slug: ${original.slug}`);
    const { body_markdown, published_at: _originalPublication, publication_status: _originalStatus, ...metadata } = original;
    const { published_at: _actualPublication, publication_status: _actualStatus, ...actualMetadata } = entry.metadata;
    assert.deepEqual(actualMetadata, metadata, `Editorial metadata changed: ${original.slug}`);
    assert.equal(entry.body, body_markdown, `Markdown changed: ${original.slug}`);
  }
}

const decode = value => value.replace(/&amp;/g, '&').replace(/&#x26;/g, '&').replace(/&#39;|&#x27;|&apos;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const plain = value => decode(value.replace(/<[^>]*>/g, '')).replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/\s+/g, ' ').trim();
const index = await read('dist/blog/index.html');
const timelineSlugs = [...index.matchAll(/<h4><a href="\/blog\/([^/]+)\//g)].map(match => match[1]);
assert.deepEqual(timelineSlugs, [...entries].reverse().map(entry => entry.metadata.slug), 'Timeline must run newest to oldest');
assert(!index.includes('datePublished'), 'Timeline milestone used as publication date');

for (const [position, { metadata, body }] of entries.entries()) {
  assert.equal(metadata.order, position + 1);
  if (metadata.published_at) {
    assert.equal(metadata.publication_status, 'published');
    assert(Number.isFinite(Date.parse(metadata.published_at)), 'Invalid publication timestamp');
    assert(Date.parse(metadata.published_at) <= Date.now(), 'Publication timestamp is in the future');
    assert(metadata.published_at.slice(0, 10) >= metadata.milestone_date, 'Publication predates the milestone');
  } else assert.notEqual(metadata.publication_status, 'published', 'Published article needs a real publication timestamp');
  if (position) assert(metadata.milestone_date >= entries[position - 1].metadata.milestone_date);
  if (metadata.milestone_end_date) assert(metadata.milestone_end_date >= metadata.milestone_date);
  const html = await read(`dist/blog/${metadata.slug}/index.html`);
  assert(html.includes('Retrospective production note'), `Missing retrospective label: ${metadata.slug}`);
  assert(plain(html).includes(metadata.display_date), `Missing milestone date: ${metadata.slug}`);
  const ld = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  assert(ld, `Missing article schema: ${metadata.slug}`);
  const schema = JSON.parse(ld[1]);
  assert.equal(schema.headline, metadata.title);
  assert.equal(schema.author.name, metadata.author);
  if (metadata.published_at) {
    assert.equal(schema.datePublished, metadata.published_at, `Incorrect publication schema: ${metadata.slug}`);
    assert(html.includes(`datetime="${metadata.published_at}"`), `Publication time missing from page: ${metadata.slug}`);
  } else assert(!('datePublished' in schema), `Unpublished article has publication schema: ${metadata.slug}`);
  const paragraphs = [...html.matchAll(/<p(?:\s[^>]*)?>([\s\S]*?)<\/p>/g)].map(match => plain(match[1]));
  for (const paragraph of body.split(/\n\n/)) {
    const paragraphText = paragraph.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*/g, '');
    assert(paragraphs.includes(plain(paragraphText)), `Missing/changed paragraph: ${metadata.slug}: ${paragraph.slice(0, 60)}`);
  }
  assert((html.match(/<em>/g) ?? []).length === (body.match(/\*[^*]+\*/g) ?? []).length, `Italic markup changed: ${metadata.slug}`);
  if (position > 0) assert(html.includes(`href="/blog/${entries[position - 1].metadata.slug}/" rel="prev"`));
  if (position < entries.length - 1) assert(html.includes(`href="/blog/${entries[position + 1].metadata.slug}/" rel="next"`));
}

async function allFiles(directory) {
  return (await Promise.all((await readdir(directory, { withFileTypes: true })).map(entry => entry.isDirectory() ? allFiles(join(directory, entry.name)) : join(directory, entry.name)))).flat();
}
const built = await allFiles('dist');
const htmlFiles = built.filter(file => file.endsWith('.html'));
assert.equal(htmlFiles.length, 9 + entries.length, 'Expected the eight site pages, blog index, and one page per article');
for (const file of htmlFiles) {
  const html = await read(file);
  assert(!/EVIDENCE\.md|posts\.json|\/Users\/|\/marketing\/dev_blog\/|editorial_draft/.test(html), `Private editorial material leaked: ${file}`);
  assert(html.includes('href="/blog'), `Blog discovery missing: ${file}`);
  for (const match of html.matchAll(/(?:href|src)="(\/[^"#?]*)(?:[?#][^"]*)?"/g)) {
    const url = decode(match[1]);
    if (url.startsWith('//')) continue;
    const path = resolve(root, 'dist', `.${url}`);
    let exists = await stat(path).catch(() => null);
    if (exists?.isDirectory()) exists = await stat(join(path, 'index.html')).catch(() => null);
    if (!exists) exists = await stat(`${path}.html`).catch(() => null);
    assert(exists?.isFile(), `Broken local URL ${url} in ${file}`);
  }
}
console.log(`PASS: ${entries.length} complete articles, newest-first timeline, historical dates/ranges, publication timestamps and schema, previous/next links, ${htmlFiles.length} built routes, all local assets/links, and no internal evidence in HTML.`);
if (process.argv[2]) console.log(`PASS: Original ${originalArticleCount} articles match the supplied editorial projection.`);
