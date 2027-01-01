import crypto from 'node:crypto';
import { env } from '../config/env.js';

const rateBuckets = new Map();

export function resetRateLimiter() {
  rateBuckets.clear();
}

export function verifyPublicSubmission(req, res, next) {
  const honeypot = typeof req.body?.ss_hp_website === 'string' ? req.body.ss_hp_website.trim() : '';
  if (honeypot !== '') {
    return res.status(400).json({
      success: false,
      message: 'Unable to process submission.',
    });
  }

  const rawIp = req.ip || req.socket?.remoteAddress || 'unknown';
  const ipHash = crypto.createHash('sha256').update(`${rawIp}:${env.ipHashSalt}`).digest('hex');

  const now = Date.now();
  const bucket = rateBuckets.get(ipHash);

  if (bucket && now - bucket.windowStart < env.rateLimitWindowMs) {
    if (bucket.count >= env.rateLimitMax) {
      return res.status(429).json({
        success: false,
        message: 'Too many submissions in a short time. Please wait a few minutes and try again.',
      });
    }
    bucket.count += 1;
  } else {
    rateBuckets.set(ipHash, { count: 1, windowStart: now });
  }

  req.ipHash = ipHash;
  return next();
}
