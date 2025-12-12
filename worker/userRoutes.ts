import { Hono } from "hono";
import { Env } from './core-utils';
export function userRoutes(app: Hono<{ Bindings: Env }>) {
    // Add more routes like this. **DO NOT MODIFY CORS OR OVERRIDE ERROR HANDLERS**
    app.get('/api/test', (c) => c.json({ success: true, data: { name: 'this works' }}));
    app.post('/api/quote-request', async (c) => {
        try {
            const data = await c.req.json();
            // In a real application, you would validate this data and send an email or save to a DB.
            // For now, we just log it to the worker console.
            console.log('[QUOTE REQUEST RECEIVED]', JSON.stringify(data, null, 2));
            return c.json({ success: true });
        } catch (error) {
            console.error('[QUOTE REQUEST ERROR]', error);
            return c.json({ success: false, error: 'Invalid request body' }, 400);
        }
    });
}