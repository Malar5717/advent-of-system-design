const SHARD_BITS = 13n;
const SEQ_BITS = 10n;
const SHARD_SHIFT = SEQ_BITS;               // 10
const TIME_SHIFT = SEQ_BITS + SHARD_BITS;   // 23

const MAX_SHARD = (1n << SHARD_BITS) - 1n;  // 8191
const MAX_SEQ = (1n << SEQ_BITS) - 1n;      // 1023

// Custom epoch: 2026-01-01 00:00:00 UTC
const DEFAULT_EPOCH = 1767225600000;

class IdGenerator {
    constructor(shardId, epochMs = DEFAULT_EPOCH) {
        const shard = BigInt(shardId);
        if (shard < 0n || shard > MAX_SHARD) {
            throw new RangeError(`shardId must be between 0 and ${MAX_SHARD}`);
        }
        this.shardId = shard;
        this.epoch = epochMs;
        this.lastMs = -1;
        this.seq = 0n;
    }

    nextId() {
        let now = Date.now();

        if (now < this.lastMs) {
            throw new Error(`Clock moved backwards by ${this.lastMs - now}ms`);
        }

        if (now === this.lastMs) {
            this.seq = (this.seq + 1n) & MAX_SEQ;
            if (this.seq === 0n) {
                // sequence exhausted for this ms, wait for the next one
                while (now <= this.lastMs) now = Date.now();
            }
        } else {
            this.seq = 0n;
        }

        this.lastMs = now;

        return (
            (BigInt(now - this.epoch) << TIME_SHIFT) |
            (this.shardId << SHARD_SHIFT) |
            this.seq
        );
    }
}

function decode(id, epochMs = DEFAULT_EPOCH) {
    const n = BigInt(id);
    return {
        timestamp: Number(n >> TIME_SHIFT) + epochMs,
        shardId: Number((n >> SHARD_SHIFT) & MAX_SHARD),
        sequence: Number(n & MAX_SEQ),
    };
}

function shardOf(id) {
    return Number((BigInt(id) >> SHARD_SHIFT) & MAX_SHARD);
}

module.exports = { IdGenerator, decode, shardOf, DEFAULT_EPOCH };