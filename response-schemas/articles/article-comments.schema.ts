export const articleCommentsSchema = {
  type: 'object',
  required: ['comments'],
  properties: {
    comments: {
      type: 'array',
      items: {
        type: 'object',
        required: ['id', 'createdAt', 'updatedAt', 'body', 'author'],
        properties: {
          id: { type: 'integer' },
          createdAt: { type: 'string', format: 'date-time' },
          updatedAt: { type: 'string', format: 'date-time' },
          body: { type: 'string' },
          author: {
            type: 'object',
            required: ['username', 'image', 'following'],
            properties: {
              username: { type: 'string' },
              bio: { type: ['string', 'null'] },
              image: { type: 'string' },
              following: { type: 'boolean' }
            }
          }
        }
      }
    }
  }
};