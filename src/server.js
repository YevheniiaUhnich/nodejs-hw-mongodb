import express from 'express';
import cors from 'cors';
import pino from 'pino-http';

import contactsRouter from './routers/contacts.js';
import { notFoundHandler } from './middlewares/notFoundHandler.js';
import { errorHandler } from './middlewares/errorHandler.js';

export const setupServer = () => {
  const app = express();

  app.use(express.json({
    type:['application/json', 'application/vnd.api+json'],
    limit: '100kB',
  })
);

  app.use(cors());

  app.use(
    pino({
    transport: {
      target: 'pino-pretty',
    },
  }),
);


app.use(contactsRouter);
app.use(notFoundHandler);
app.use(errorHandler);


return app;
}