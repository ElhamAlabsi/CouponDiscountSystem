
import { BadRequestException } from '@nestjs/common';

export class TooManyAttemptsException extends BadRequestException {
    constructor(waitSeconds: number) {
        super({
            status: 'failed',
            reason: 'rate_limit',
            message: `Too many attempts. Try again in ${waitSeconds} seconds.`
        });
    }
}