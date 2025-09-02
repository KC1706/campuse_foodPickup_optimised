import { Router } from 'express';
import { listRestaurants, getRestaurant, patchQueue } from '../controllers/restaurant.controller';
import { auth } from '../middleware/auth';
import { Server } from 'socket.io';

// We need access to io inside route handler for broadcasting queue updates.
// We'll export a function to create the router if we wanted to inject io, but for simplicity
// we'll attach io to app.locals in index.ts and read it here.

const router = Router();

router.get('/', listRestaurants);
router.get('/:id', getRestaurant);

// Example protected route to update queue status
// Requires Bearer token; in a real app, also check role is RESTAURANT_OWNER
router.patch('/:id/queue', auth, (req, res, next) => {
  const io: Server | undefined = req.app.get('io');
  if (!io) return res.status(500).json({ error: 'Socket not initialized' });
  return (patchQueue(io))(req, res, next as any);
});

export default router;
