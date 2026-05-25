import rss from '@astrojs/rss';
import type { APIContext } from 'astro';

const posts = [
  {
    slug: 'why-i-built-a-dsl',
    title: 'Why I killed the DAG and built a DSL',
    date: 'May 2026',
    description: 'We had an n8n-style workflow builder. It worked. Then an AP automation workflow hit 50 nodes and I realized nobody could read it, nobody could review it, and no AI could build it. So I wrote a compiler.',
  },
  {
    slug: 'manipulate-the-populace',
    title: 'New York, New South Wales, and How to Manipulate the Populace into Complacence',
    date: 'October 2025',
    description: "Arnstein's ladder of citizen participation, the LMDC, and my time on the NSW Regional Youth Taskforce.",
  },
  {
    slug: 'wicked-problems',
    title: 'Wicked Problems and Software',
    date: 'September 2025',
    description: "Rittel and Webber's wicked problems, and why software engineering is the practice of solving them.",
  },
  {
    slug: 'suburban-rail-loop',
    title: "Melbourne's Suburban Rail Loop",
    date: 'June 2025',
    description: '$58 billion on tunnel-bored rail through low-density suburbia. The economics boggle the mind.',
  },
  {
    slug: 'how-the-automobile-killed-the-american-city',
    title: 'How the Automobile Killed the American City',
    date: 'May 2025',
    description: "The car's destruction of New York and Los Angeles, from Moses to the modern freeway.",
  },
  {
    slug: 'where-i-was-raised',
    title: 'Where I Was Raised',
    date: 'March 2025',
    description: 'Cobble Hill, Brooklyn: what a walkable neighbourhood taught me about what cities should be.',
  },
  {
    slug: 'songlines',
    title: "Reflection on Munya Andrews' Songlines",
    date: '2025',
    description: 'Lenape traces beneath New York, the Gowanus Canal, and what Munya Andrews taught me about looking at land.',
  },
];

export function GET(context: APIContext) {
  return rss({
    title: 'Francois van Kempen',
    description: 'Notes on systems, cities, and the decisions that shape them.',
    site: context.site!,
    items: posts.map(post => ({
      title: post.title,
      pubDate: new Date(post.date),
      description: post.description,
      link: `/writing/${post.slug}`,
    })),
  });
}
