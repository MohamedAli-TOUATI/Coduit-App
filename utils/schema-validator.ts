import Ajv from 'ajv';
import { articleCreateSchema } from '../response-schemas/articles/create-article.schema';
import { articleGetSchema } from '../response-schemas/articles/get-article.schema';
import { articleCommentsSchema } from '../response-schemas/articles/article-comments.schema';
import { articlesListSchema } from '../response-schemas/articles/articles-list.schema';

const ajv = new Ajv();

const schemas = {
  articles: {
    'POST_article': articleCreateSchema,
    'GET_article': articleGetSchema,
    'GET_article_comments': articleCommentsSchema,
    'GET_articles': articlesListSchema
  }
};

export async function validateSchema(group: string, type: string, data: any) {
  const schema = schemas[group][type];
  if (!schema) {
    throw new Error(`Schema not found for ${group}/${type}`);
  }

  const validate = ajv.compile(schema);
  const valid = validate(data);
  
  if (!valid) {
    throw new Error(`Schema validation failed: ${JSON.stringify(validate.errors)}`);
  }
}