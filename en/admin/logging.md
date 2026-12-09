# Server logging

[Deutsch](../../admin/logging.md)

Only administrators on the configured services server can configure logging.

## Setup
1. Create a private staff log channel and grant the bot access.
2. Run `/logging setup`, choose the channel and set all 13 event groups to On (An) or Off (Aus).
3. Check settings with `/logging status`.

| Option | Events |
| --- | --- |
| voice_join | Voice join |
| voice_leave | Voice leave |
| voice_move | Channel changes and moves |
| voice_mute | Server mute and deafen |
| voice_stream | Stream start and stop |
| voice_video | Camera on/off |
| members | Members, profiles and roles |
| messages | Edits, deletions and bulk deletions |
| channels | Channel creation, updates and deletion |
| roles | Role creation, updates and deletion |
| moderation | Bans and unbans |
| actions | Invites |
| server | Server settings and profile changes |

## Role exclusions
- `/logging exclude add role:` – Exclude role members from user logs.
- `/logging exclude remove role:` – Remove exclusion.
- `/logging exclude list` – List exclusions.
- `/logging exclude clear` – Clear all exclusions.

Use `/logging disable` to disable logging. Restrict log-channel access and enable only necessary events.
