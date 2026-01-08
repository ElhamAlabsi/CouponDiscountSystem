import { Injectable } from '@nestjs/common';
import { TooManyAttemptsException } from 'src/exceptions/attempts.exception';

interface RateLimitRecord {
    count: number;
    resetAt: number;
}

@Injectable()
export class RateLimiterService {
    private attempts = new Map<number, RateLimitRecord>();

    checkLimit(userId: number): void {
        const now = Date.now();
        const record = this.attempts.get(userId);

        if (!record || now >= record.resetAt) {
            return;
        }

        if (record.count >= 5) {
            const waitSeconds = Math.ceil((record.resetAt - now) / 1000);
            throw new TooManyAttemptsException(waitSeconds);
        }
    }

    incrementFailure(userId: number): void {
        const now = Date.now();
        const record = this.attempts.get(userId);

        if (!record || now >= record.resetAt) {
            this.attempts.set(userId, {
                count: 1,
                resetAt: now + 600_000
            });
        } else {
            record.count++;
        }
    }

    resetUser(userId: number): void {
        this.attempts.delete(userId);
    }
}