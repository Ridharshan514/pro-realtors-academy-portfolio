import ceremonyGroup from '@/assets/ceremony-group.jpg?w=1200&format=webp&quality=80';
import ceremonyAward from '@/assets/ceremony-award.jpg?w=1200&format=webp&quality=80';
import ceremonyCertificate from '@/assets/ceremony-certificate.jpg?w=1200&format=webp&quality=80';
import eventGraduates from '@/assets/event-graduates.jpg?w=1200&format=webp&quality=80';
import eventSpeaker from '@/assets/event-speaker.jpg?w=1200&format=webp&quality=80';
import primeAudience from '@/assets/prime-event-audience-1.jpg?w=1200&format=webp&quality=80';
import primeGroup from '@/assets/prime-event-group-1.jpg?w=1200&format=webp&quality=80';
import eventGroup from '@/assets/event-group.jpg?w=1200&format=webp&quality=80';
import type { BlogPost } from './blogPosts';

const images: Record<string, string> = {
  'pro-realtors-academy-makes-history-first-real-estate-graduates-sri-lanka': ceremonyGroup,
  'pro-realtors-academy-inaugural-certificate-ceremony-newswire': ceremonyAward,
  'pro-realtors-academy-unveils-sri-lanka-first-real-estate-education-programme': ceremonyCertificate,
  'pro-realtors-academy-featured-businesscafe-inaugural-ceremony': ceremonyGroup,
  'why-tvec-approved-real-estate-course-matters': eventGraduates,
  'top-5-skills-successful-real-estate-agents-sri-lanka': eventSpeaker,
  'real-estate-investment-opportunities-sri-lanka-2025': primeAudience,
  'student-success-story-from-beginner-to-top-agent': primeGroup,
  'how-to-start-real-estate-career-sri-lanka': eventGroup,
  'understanding-sri-lanka-property-law-basics': eventSpeaker,
};

// Keep podcast thumbnails unchanged and use the same real photo in all article contexts.
export function getBlogImage(post: BlogPost): string {
  return images[post.slug] || (post.featuredImage !== '/placeholder.svg' ? post.featuredImage : eventGroup);
}