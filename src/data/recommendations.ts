// Excerpts from LinkedIn recommendations, quoted word for word (cuts marked with …).
// The quotes stay in English on the German site too: they are other people's words.
// Source: https://www.linkedin.com/in/abdul-jalil-memon/details/recommendations/
import type { L } from '../i18n';

export type Recommendation = {
  quote: string;
  name: string;
  role: string; // their own LinkedIn headline, shortened
  relation: L; // how LinkedIn describes the relationship
};

export const recommendationsUrl = 'https://www.linkedin.com/in/abdul-jalil-memon/details/recommendations/';

export const recommendations: Recommendation[] = [
  {
    quote:
      'I managed Abdul for three years on our threat intelligence platform and he was one of the engineers I leaned on the most. … He never limited himself to one area. … he followed his work through until it was running in production.',
    name: 'Faisal Hafeez',
    role: 'Head of Product Design and Engineering, StrikeReady',
    relation: { en: 'Managed Abdul directly', de: 'Direkter Vorgesetzter' },
  },
  {
    quote:
      'What I valued most is that once something was his, I never had to worry about it being delivered. He’s a quick learner, takes real ownership, and is a genuinely good person to work with.',
    name: 'Muhammad Usama',
    role: 'Senior Software Engineer',
    relation: { en: 'Managed Abdul directly at TechnoGenics', de: 'Direkter Vorgesetzter bei TechnoGenics' },
  },
  {
    quote:
      'Abdul consistently stood out as one of the top performers on our team, demonstrating exceptional problem-solving skills, strong software engineering fundamentals, and technical rigor.',
    name: 'Victor Lucas Santos de Oliveira',
    role: 'AI Engineer, Turing',
    relation: { en: 'Same team at Turing', de: 'Im selben Team bei Turing' },
  },
  {
    quote:
      'Abdul was someone you could always count on to take ownership of his work and deliver high-quality solutions. He has a strong technical foundation, learns quickly, and approaches challenges with a positive, solution-oriented mindset.',
    name: 'Muhammad Mehlab',
    role: 'Senior Backend Developer',
    relation: { en: 'Same team at TechnoGenics', de: 'Im selben Team bei TechnoGenics' },
  },
];
