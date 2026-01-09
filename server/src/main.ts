import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ExpressAdapter } from '@nestjs/platform-express';
import * as express from 'express';

// Create an Express server
const server = express();

const createNestServer = async (server: express.Express) => {
  const app = await NestFactory.create(AppModule, new ExpressAdapter(server));
  app.enableCors(); // Allow frontend to connect
  await app.init();
  return server;
};

// Export server for Vercel
export default createNestServer(server);
