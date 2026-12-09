# Admin commands

[Deutsch](../../admin/commands.md)

Administrator permission is required unless otherwise noted.

| Command | Purpose |
| --- | --- |
| `/ping` | Check bot availability (all members) |
| `/raid create` | Create raid (all members) |
| `/raid list` | List upcoming raids (all members) |
| `/raid-test create` | Create a labelled test raid without a role ping |
| `/raid-test list` | List raids through the test command |
| `/raid-for player:` | Create a raid for a member who becomes leader in slot 1 |
| `/raid-ping set role:` | Configure ping role |
| `/raid-ping remove` | Disable ping |
| `/raid-ping status` | Check ping settings |
| `/raid banner set title: image:` | Upload banner |
| `/raid banner remove title:` | Remove banner |

## Raid ping
Use `/raid-ping set` with a normal server role. Managed roles and @everyone are not allowed. Normal raids ping only when a role is configured; test raids never ping.

## Banners
Choose the matching raid title and upload PNG, JPG, GIF or WebP up to 10 MB. Existing matching posts are updated too. Banners are stored per server.

Other modules: [CoboDex RSS](./rss.md) and [Logging](./logging.md).
