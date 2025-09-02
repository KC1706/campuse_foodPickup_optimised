import { io, Socket } from 'socket.io-client';

let socket: Socket | null = null;

export const setupSocket = () => {
  if (!socket) {
    // Point to your backend origin (no /api)
    const URL = 'http://localhost:3000';
    socket = io(URL, { transports: ['websocket'] });
  }
};

export const getSocket = () => {
  if (!socket) throw new Error('Socket not initialized. Call setupSocket() first.');
  return socket;
};
