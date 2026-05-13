import express from "express";
import cors from 'cors';
import pino from 'pino-http';
import { Contact } from './db/models/contact.js';

export const setupServer = () => {
  const app = express();

  app.use(cors());
  app.use(pino());

  app.get('/contacts', async (req, res) => {
  const contacts = await Contact.find();

  res.status(200).json({
    data: contacts,
  });
});

  app.use((req, res) => {
    res.status(404).json({
      message: 'Route not found',
    });
  });

  return app;
};