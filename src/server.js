import express from 'express';
import cors from 'cors';
import pino from 'pino-http';

import {
  getContactsController,
  getContactByIdController,
} from './controllers/contacts.js';

export const setupServer = () => {
  const app = express();

  app.use(cors());
  app.use(pino());

  app.get('/contacts', getContactsController);
  app.get('/contacts/:contactId', getContactByIdController);

  app.use((req, res) => {
    res.status(404).json({
      message: 'Route not found',
    });
  });

  return app;
};