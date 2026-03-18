import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

export interface AuthRequest extends Request {
  userId?: string;
  userEmail?: string;
  userCredits?: number;
}

export function authMiddleware(req: AuthRequest, res: Response, next: NextFunction): void {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Token de autenticação ausente' });
    return;
  }

  const token = authHeader.substring(7);
  const secret = process.env.JWT_SECRET || 'transcria-secret-key-2024';

  try {
    const decoded = jwt.verify(token, secret) as {
      userId: string;
      email: string;
      credits: number;
    };
    req.userId = decoded.userId;
    req.userEmail = decoded.email;
    req.userCredits = decoded.credits;
    next();
  } catch {
    res.status(401).json({ error: 'Token inválido ou expirado' });
  }
}
