import { Request, Response } from 'express';
import { PrismaClient, QueueStatus } from '@prisma/client';
import { Server } from 'socket.io';

const prisma = new PrismaClient();

export const listRestaurants = async (_req: Request, res: Response) => {
  try {
    const restaurants = await prisma.restaurant.findMany({
      include: { reviews: true },
    });
    res.json(restaurants);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getRestaurant = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const restaurant = await prisma.restaurant.findUnique({
      where: { id },
      include: { menuItems: true, reviews: true },
    });
    if (!restaurant) return res.status(404).json({ error: 'Not found' });
    res.json(restaurant);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const patchQueue = (io: Server) => async (req: Request, res: Response) => {
  const { id } = req.params;
  const { status, estimatedWaitTime } = req.body as { status: QueueStatus; estimatedWaitTime: number };
  try {
    const updated = await prisma.restaurant.update({
      where: { id },
      data: { queueStatus: status, estimatedWaitTime },
    });
    io.emit('queueUpdate', { restaurantId: id, status, waitTime: estimatedWaitTime });
    res.json(updated);
  } catch (error: any) {
    if (error.code === 'P2025') return res.status(404).json({ error: 'Not found' });
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
};
