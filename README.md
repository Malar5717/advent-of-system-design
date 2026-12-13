# Day 1/12: Snowflake ID generator

**What is a Snowflake ID?** A 64-bit ID made of a timestamp, a shard number and a counter. That makes it unique, sortable by time, and the shard can be read straight from the ID. Instagram used this idea to spread data across many database shards without a central ID server.

**Our approach:** The layout is 41 bits of timestamp, 13 bits of shard and 10 bits of sequence, in plain JavaScript using `BigInt`. It waits for the next millisecond if the counter runs out, and throws an error if the clock goes backwards. IDs count milliseconds from a custom epoch (2026-01-01 by default). Use `new IdGenerator(shardId).nextId()` to create IDs, and `decode(id)` or `shardOf(id)` to read them back. Run `node index.js` for a demo.

```
Advent of System Design | 1/12❄️

Instagram doesn't scan every database partition when looking for something. So how does it know where to look?

The trick is in the ID. A snowflake ID. 

Like real snowflakes, no two are alike. These IDs never collide, even when generated in the same millisecond on different servers.

1. the timestamp, 2. The shard number, 3. A sequence number are packed into it!
So it also sorts by time and tells which shard holds it. No central ID server or no lookup table.

Why not just use UUID? it's random, while snowflake IDs have more structure! 

Can two ever match? only if the clock drifts or the servers share the same identity  

I rebuilt a Snowflake ID generator in JavaScript
I'll reuse it when I hit a trillion users 😌
```