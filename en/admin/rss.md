# CoboDex RSS

[Deutsch](../../admin/rss.md)

Only administrators on the configured services server can use this module.

1. Run `/rss set-channel` and select a text channel.
2. Use `/rss status` to check the channel, last successful fetch and last error.
3. New Babel updates are posted automatically; polling runs every five minutes.

On the first fetch without a saved feed position, the newest item is recorded as a baseline rather than posted. Temporary errors are retried on the next poll. Check bot channel permissions if delivery fails.

Use `/rss disable` to turn the module off.
