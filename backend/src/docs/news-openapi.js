module.exports = {
  openapi: '3.0.3',
  info: {
    title: 'GSafe API',
    version: '1.0.0',
    description: 'Read-only API for published news articles.',
  },
  servers: [{ url: '/api/v1/news' }],
  tags: [{ name: 'News' }],
  paths: {
    '/': {
      get: {
        tags: ['News'],
        summary: 'List and search published news',
        parameters: [
          {
            name: 'page',
            in: 'query',
            schema: { type: 'integer', minimum: 1, default: 1 },
          },
          {
            name: 'limit',
            in: 'query',
            schema: { type: 'integer', minimum: 1, maximum: 50, default: 9 },
          },
          {
            name: 'q',
            in: 'query',
            description: 'Search title and excerpt (maximum 120 characters).',
            schema: { type: 'string', maxLength: 120 },
          },
          {
            name: 'category',
            in: 'query',
            description: 'Category slug, for example pccc.',
            schema: { type: 'string', maxLength: 80 },
          },
        ],
        responses: {
          200: {
            description: 'News list and pagination information.',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    data: {
                      type: 'array',
                      items: { $ref: '#/components/schemas/Article' },
                    },
                    pagination: { $ref: '#/components/schemas/Pagination' },
                  },
                },
              },
            },
          },
          400: { $ref: '#/components/responses/BadRequest' },
          500: { $ref: '#/components/responses/ServerError' },
        },
      },
    },
    '/categories': {
      get: {
        tags: ['News'],
        summary: 'List news categories',
        responses: {
          200: {
            description: 'News categories and their published article counts.',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    data: {
                      type: 'array',
                      items: { $ref: '#/components/schemas/Category' },
                    },
                  },
                },
              },
            },
          },
          500: { $ref: '#/components/responses/ServerError' },
        },
      },
    },
    '/featured': {
      get: {
        tags: ['News'],
        summary: 'List featured news',
        parameters: [
          {
            name: 'limit',
            in: 'query',
            schema: { type: 'integer', minimum: 1, maximum: 10, default: 3 },
          },
        ],
        responses: {
          200: {
            description: 'Featured articles.',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    data: {
                      type: 'array',
                      items: { $ref: '#/components/schemas/Article' },
                    },
                  },
                },
              },
            },
          },
          400: { $ref: '#/components/responses/BadRequest' },
          500: { $ref: '#/components/responses/ServerError' },
        },
      },
    },
    '/{slug}': {
      get: {
        tags: ['News'],
        summary: 'Get a news article by slug',
        parameters: [{ $ref: '#/components/parameters/Slug' }],
        responses: {
          200: {
            description: 'The requested article.',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    data: { $ref: '#/components/schemas/Article' },
                  },
                },
              },
            },
          },
          404: { $ref: '#/components/responses/NotFound' },
          500: { $ref: '#/components/responses/ServerError' },
        },
      },
    },
    '/{slug}/related': {
      get: {
        tags: ['News'],
        summary: 'Get related articles',
        parameters: [{ $ref: '#/components/parameters/Slug' }],
        responses: {
          200: {
            description: 'Articles in the same category.',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    data: {
                      type: 'array',
                      items: { $ref: '#/components/schemas/Article' },
                    },
                  },
                },
              },
            },
          },
          404: { $ref: '#/components/responses/NotFound' },
          500: { $ref: '#/components/responses/ServerError' },
        },
      },
    },
  },
  components: {
    parameters: {
      Slug: {
        name: 'slug',
        in: 'path',
        required: true,
        schema: { type: 'string' },
      },
    },
    schemas: {
      Article: {
        type: 'object',
        properties: {
          slug: { type: 'string' },
          title: { type: 'string' },
          excerpt: { type: 'string' },
          contentHtml: { type: 'string', nullable: true },
          coverImageUrl: { type: 'string', format: 'uri' },
          sourceUrl: { type: 'string', format: 'uri', nullable: true },
          featured: { type: 'boolean' },
          displayOrder: { type: 'integer' },
          publishedAt: { type: 'string', format: 'date-time', nullable: true },
          category: { $ref: '#/components/schemas/Category' },
        },
      },
      Category: {
        type: 'object',
        properties: {
          slug: { type: 'string' },
          name: { type: 'string' },
          displayOrder: { type: 'integer' },
          articleCount: { type: 'integer' },
        },
      },
      Pagination: {
        type: 'object',
        properties: {
          page: { type: 'integer' },
          limit: { type: 'integer' },
          total: { type: 'integer' },
          totalPages: { type: 'integer' },
        },
      },
      Error: {
        type: 'object',
        properties: { error: { type: 'string' } },
      },
    },
    responses: {
      BadRequest: {
        description: 'Invalid query parameter.',
        content: {
          'application/json': { schema: { $ref: '#/components/schemas/Error' } },
        },
      },
      NotFound: {
        description: 'The requested article was not found.',
        content: {
          'application/json': { schema: { $ref: '#/components/schemas/Error' } },
        },
      },
      ServerError: {
        description: 'The service could not complete the request.',
        content: {
          'application/json': { schema: { $ref: '#/components/schemas/Error' } },
        },
      },
    },
  },
};
