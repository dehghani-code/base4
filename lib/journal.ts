export type PostBlock =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'quote'; text: string };

export type Post = {
  slug: string;
  title: string;
  category: string;
  date: string;
  dateLabel: string;
  readTime: string;
  author: string;
  excerpt: string;
  cover: string;
  body: PostBlock[];
};

export const posts: Post[] = [
  {
    slug: 'the-weight-of-silence',
    title: 'The Weight of Silence',
    category: 'Essay',
    date: '2026-11-12',
    dateLabel: '12 November 2026',
    readTime: '6 min read',
    author: 'Ayesha Rahman',
    excerpt:
      'On the architecture of restraint: why the most generous rooms are often the ones that say the least.',
    cover: '/images/journal-facade.jpg',
    body: [
      {
        type: 'p',
        text: 'There is a particular quality to a room that has been left alone. It is not emptiness — it is a kind of attention. The walls are doing less, and so the light is doing more. In our own work, the projects that have aged best are the ones where we resisted the final gesture, the extra material, the additional line.',
      },
      {
        type: 'p',
        text: 'Restraint is often described as a style. It is better understood as a discipline. Every decision to remove something is a decision to trust the proportions, the material and the occupant. When a concrete wall is left bare, it must be a very good concrete wall. When a room has one window, that window must be exactly where the light is wanted.',
      },
      {
        type: 'quote',
        text: 'Silence in architecture is not the absence of sound. It is the absence of noise — visual, material, programmatic.',
      },
      {
        type: 'h2',
        text: 'Working with fewer moves',
      },
      {
        type: 'p',
        text: 'On the Private Residence in Lahore, we spent four months on a single junction between the concrete soffit and the glazing. The detail is almost invisible in the finished house. It is also the reason the roof appears to float. Restraint does not mean less work; it means more work, concentrated in fewer places.',
      },
      {
        type: 'p',
        text: 'This is what we mean when we describe a building as quiet. It is not that it has nothing to say. It is that it has decided what matters, and removed everything else.',
      },
    ],
  },
  {
    slug: 'concrete-light-and-the-long-afternoon',
    title: 'Concrete, Light and the Long Afternoon',
    category: 'Material',
    date: '2026-09-28',
    dateLabel: '28 September 2026',
    readTime: '8 min read',
    author: 'Daniyal Qureshi',
    excerpt:
      'A note on board-formed concrete, and why the marks of its making are the point rather than the problem.',
    cover: '/images/interior.jpg',
    body: [
      {
        type: 'p',
        text: 'Concrete is a record of its own construction. The grain of the timber, the position of the tie rods, the seams between panels — all of it remains in the surface. For a long time the industry treated these marks as defects to be rendered over. We treat them as the drawing.',
      },
      {
        type: 'p',
        text: 'On site, we build full-scale mock-ups before a single wall is poured. The contractor pours, we look at it in the afternoon light, and we adjust the mix, the release agent, the board width. It is a slow way to work. It is also the only way to get a wall that can be left unfinished.',
      },
      {
        type: 'quote',
        text: 'A material that shows how it was made asks the building to be honest about everything else.',
      },
      {
        type: 'h2',
        text: 'The afternoon as a design tool',
      },
      {
        type: 'p',
        text: 'We schedule our site visits for the late afternoon, when the sun is low enough to reveal the texture of a wall. A surface that reads as flat at noon will often show every imperfection at five o’clock. If it holds up then, it will hold up for the next fifty years.',
      },
      {
        type: 'p',
        text: 'This is also why our interiors are deliberately quiet in colour. The concrete provides the variation; the oak and the stone provide the warmth; the light does the rest.',
      },
    ],
  },
  {
    slug: 'notes-from-the-site-lahore',
    title: 'Notes from the Site: Lahore',
    category: 'Studio',
    date: '2026-08-05',
    dateLabel: '5 August 2026',
    readTime: '5 min read',
    author: 'Sana Iqbal',
    excerpt:
      'Six weeks of formwork, one monsoon, and a model that predicted almost everything.',
    cover: '/images/model.jpg',
    body: [
      {
        type: 'p',
        text: 'The house is now structurally complete. The upper volume is carrying its own weight across a four-metre cantilever, and the terrace beneath it has become the coolest place on the site — which is exactly what the model promised, and exactly what the client doubted until last week.',
      },
      {
        type: 'p',
        text: 'We build a physical model of every project at 1:50 before construction begins. It is an old habit and an expensive one. But it is the only way to understand how a building will feel in section: where the shade falls, how the rooms connect, how much sky you see from a doorway.',
      },
      {
        type: 'quote',
        text: 'The model does not predict everything. It predicts the things that are expensive to change.',
      },
      {
        type: 'h2',
        text: 'What the monsoon taught us',
      },
      {
        type: 'p',
        text: 'The first monsoon arrived before the roof was sealed. We watched the water run across the slab and found one low point we had not anticipated — a two-centimetre fall that would have pooled water against the glazing. The screed was adjusted the following week. The detail now has a small, deliberate drain.',
      },
      {
        type: 'p',
        text: 'The house will be finished in the spring. We will photograph it in the late afternoon, as we always do.',
      },
    ],
  },
];

export function getPost(slug: string): Post | undefined {
  return posts.find((post) => post.slug === slug);
}

export function getNextPost(slug: string): Post {
  const index = posts.findIndex((post) => post.slug === slug);
  return posts[(index + 1) % posts.length];
}
