import welcomePost from '../posts/welcome-to-my-blog.md?raw';
import vitePost from '../posts/migrating-to-vite.md?raw';
import coffeePost from '../posts/coffee-and-code.md?raw';

const postFiles = {
  'welcome-to-my-blog': welcomePost,
  'migrating-to-vite': vitePost,
  'coffee-and-code': coffeePost,
};

const parseFrontmatter = (raw) => {
  const normalized = raw.replace(/\r\n/g, '\n');
  const match = /^---\n([\s\S]*?)\n---\n?([\s\S]*)$/.exec(normalized);
  if (!match) {
    return { data: {}, content: normalized };
  }

  const data = {};
  for (const line of match[1].split('\n')) {
    const colonIndex = line.indexOf(':');
    if (colonIndex === -1) continue;
    const key = line.slice(0, colonIndex).trim();
    let value = line.slice(colonIndex + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    if (key) data[key] = value;
  }

  return { data, content: match[2].trimStart() };
};

export const getAllPosts = () => {
  const posts = Object.entries(postFiles).map(([filename, raw]) => {
    const { data, content } = parseFrontmatter(raw);
    return {
      ...data,
      content,
      slug: data.slug || filename,
    };
  });

  return posts.sort((a, b) => new Date(b.date) - new Date(a.date));
};

export const formatPostDate = (dateStr) => {
  if (!dateStr) return '';
  // Parse YYYY-MM-DD as a local calendar date so UTC midnight doesn't shift back a day in negative timezones.
  const dateOnlyMatch = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(dateStr).trim());
  const date = dateOnlyMatch
    ? new Date(Number(dateOnlyMatch[1]), Number(dateOnlyMatch[2]) - 1, Number(dateOnlyMatch[3]))
    : new Date(dateStr);

  if (Number.isNaN(date.getTime())) return String(dateStr);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};

export const getPostBySlug = (slug) => {
  const posts = getAllPosts();
  return posts.find((post) => post.slug === slug);
};
