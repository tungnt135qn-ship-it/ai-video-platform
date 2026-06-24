import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import { randomUUID } from 'crypto';

@Injectable()
export class CorrelationIdMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    const correlationHeader = 'x-correlation-id';
    const correlationId = req.headers[correlationHeader] || randomUUID();
    
    // Inject into request headers
    req.headers[correlationHeader] = correlationId;
    
    // Also inject into response headers
    res.setHeader(correlationHeader, correlationId);
    
    next();
  }
}
