# Server-Logging

[English](../en/admin/logging.md)

Nur Administratoren auf dem konfigurierten Services-Server können Logging konfigurieren.

## Einrichtung
1. Einen privaten Staff-Logkanal anlegen und dem Bot Zugriff geben.
2. `/logging setup` ausführen, Kanal auswählen und alle 13 Ereignisgruppen auf An oder Aus setzen.
3. Mit `/logging status` die Einstellungen prüfen.

| Option | Ereignisse |
| --- | --- |
| voice_join | Voice-Beitritt |
| voice_leave | Voice verlassen |
| voice_move | Kanalwechsel und Verschieben |
| voice_mute | Server-Mute und Server-Deafen |
| voice_stream | Stream-Start und -Ende |
| voice_video | Kamera an/aus |
| members | Mitglieder, Profile und Rollen |
| messages | Bearbeiten, Löschen, Bulk-Löschen |
| channels | Kanäle erstellen, ändern, löschen |
| roles | Rollen erstellen, ändern, löschen |
| moderation | Bans und Unbans |
| actions | Einladungen |
| server | Servereinstellungen und Profiländerungen |

## Rollenausschlüsse
- `/logging exclude add role:` – Rolle von personenbezogenen Logs ausschließen.
- `/logging exclude remove role:` – Ausschluss entfernen.
- `/logging exclude list` – Ausschlüsse anzeigen.
- `/logging exclude clear` – Alle Ausschlüsse entfernen.

Mit `/logging disable` deaktivierst du das Logging. Beschränke den Zugriff auf Logkanäle und aktiviere nur benötigte Ereignisse.
