import { Request, Response, NextFunction } from 'express';

export const basicAuth = (req: Request, res: Response, next: NextFunction) => {
    // TODO: Replace with database token validation
  const authHeader = req.headers.authorization;
  if (authHeader === 'Bearer valid_token_123') {
    next();
  } else {
    res.status(401).json({ message: 'Unauthorized' });
  }
};
