// Vercel entry point. Vercel compiles this file (and everything it imports from src/)
// on every deploy and sends each request to the Express app, so the live API always
// runs the current source code. Local development still uses src/server.ts.
import app from '../src/app';

export default app;
