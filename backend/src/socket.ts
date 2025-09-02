import { Server, Socket } from 'socket.io';
import { PrismaClient, QueueStatus } from '@prisma/client';

const prisma = new PrismaClient();

export const setupSocket = (io: Server) => {
  io.on('connection', (socket: Socket) => {
    console.log('A user connected:', socket.id);

    socket.on('disconnect', () => {
      console.log('User disconnected:', socket.id);
    });
  });
};

export const updateQueueStatus = async (
  io: Server,
  restaurantId: string,
  status: QueueStatus,
  waitTime: number
) => {
  await prisma.restaurant.update({
    where: { id: restaurantId },
    data: { queueStatus: status, estimatedWaitTime: waitTime },
  });
  io.emit('queueUpdate', { restaurantId, status, waitTime });
};
