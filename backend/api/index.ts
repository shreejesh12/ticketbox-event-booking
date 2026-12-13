import './_prepare';
import app from '../src/app';

// Every request is rewritten here by vercel.json, so Express keeps its own routing.
export default function handler(req: any, res: any): void {
  app(req, res);
}
