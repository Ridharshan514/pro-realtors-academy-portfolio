import { describe, expect, test } from 'bun:test';
import { pageUrl, robotsDirective } from '../src/utils/seoPolicy';
import { courseSchema } from '../src/utils/structuredData';

describe('SEO rules', () => {
  test('canonicals use the primary academy domain and page path', () => {
    expect(pageUrl('/blog')).toBe('https://www.prorealtorsacademy.com/blog');
  });
  test('missing or hidden pages exclude indexing', () => {
    expect(robotsDirective(true)).toBe('noindex, follow');
    expect(robotsDirective(false)).toContain('index, follow');
  });
  test('course duration remains two months', () => {
    expect(courseSchema.hasCourseInstance.duration).toBe('P2M');
  });
  test('Sinhala upfront course price remains Rs. 33000', () => {
    expect(courseSchema.offers.price).toBe('33000');
    expect(courseSchema.offers.priceCurrency).toBe('LKR');
  });
  test('unverified aggregate ratings are not published', () => {
    expect(Object.prototype.hasOwnProperty.call(courseSchema, 'aggregateRating')).toBe(false);
  });
  test('module counts are not misrepresented as credits', () => {
    expect(Object.prototype.hasOwnProperty.call(courseSchema, 'numberOfCredits')).toBe(false);
  });
});