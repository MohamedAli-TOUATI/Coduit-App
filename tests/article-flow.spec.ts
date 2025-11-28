import { test, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';
import { validateSchema } from '../utils/schema-validator';

interface Article {
  slug: string;
  title: string;
  description: string;
  body: string;
  tagList: string[];
  createdAt: string;
  updatedAt: string;
  favorited: boolean;
  favoritesCount: number;
  author: {
    username: string;
    bio: string | null;
    image: string;
    following: boolean;
  };
}

interface ArticleListResponse {
  articles: Article[];
  articlesCount: number;
}

test.describe('HAR Flow - Article Creation and Retrieval', () => {
  test('should create and retrieve article', async ({ request }) => {
    // Create article request
    const randomTitle = faker.lorem.sentence(3);
    const randomDescription = faker.lorem.sentence(5);
    const randomBody = faker.lorem.paragraph();
    
    const createResponse = await request.post('/api/articles', {
      data: {
        article: {
          title: randomTitle,
          description: randomDescription,
          body: randomBody,
          tagList: []
        }
      }
    });

    expect(createResponse.ok()).toBeTruthy();
    expect(createResponse.status()).toBe(201);

    const createArticleData = await createResponse.json();
    await validateSchema('articles', 'POST_article', createArticleData);
    
    const articleSlug = createArticleData.article.slug;

    // Get article request
    const getResponse = await request.get(`/api/articles/${articleSlug}`);
    
    expect(getResponse.ok()).toBeTruthy();
    expect(getResponse.status()).toBe(200);
    
    const getArticleData = await getResponse.json();
    await validateSchema('articles', 'GET_article', getArticleData);

    // Verify article data
    expect(getArticleData.article.title).toBe(randomTitle);
    expect(getArticleData.article.description).toBe(randomDescription);
    expect(getArticleData.article.body).toBe(randomBody);

    // Get article comments
    const commentsResponse = await request.get(`/api/articles/${articleSlug}/comments`);
    
    expect(commentsResponse.ok()).toBeTruthy();
    expect(commentsResponse.status()).toBe(200);
    
    const commentsData = await commentsResponse.json();
    await validateSchema('articles', 'GET_article_comments', commentsData);
    expect(commentsData.comments).toEqual([]);

    // Get articles list
    const listResponse = await request.get('/api/articles', {
      params: {
        limit: 10,
        offset: 0
      }
    });
    
    expect(listResponse.ok()).toBeTruthy();
    expect(listResponse.status()).toBe(200);
    
    const listData = await listResponse.json() as ArticleListResponse;
    await validateSchema('articles', 'GET_articles', listData);

    // Verify created article is in the list
    const foundArticle = listData.articles.find(article => article.slug === articleSlug);
    expect(foundArticle).toBeTruthy();
    expect(foundArticle?.title).toBe(randomTitle);
  });
});