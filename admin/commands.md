# Admin-Commands

[English](../en/admin/commands.md)

Diese Befehle erfordern Administratorrechte, sofern nicht anders angegeben.

| Befehl | Funktion |
| --- | --- |
| `/ping` | Bot prüfen (alle Member) |
| `/raid create` | Raid erstellen (alle Member) |
| `/raid list` | Kommende Raids anzeigen (alle Member) |
| `/raid-test create` | Markierten Test-Raid ohne Rollenping erstellen |
| `/raid-test list` | Raid-Übersicht über Test-Command |
| `/raid-for player:` | Raid für ein Mitglied erstellen; Mitglied wird Leader auf Slot 1 |
| `/raid-ping set role:` | Ping-Rolle festlegen |
| `/raid-ping remove` | Ping deaktivieren |
| `/raid-ping status` | Ping-Konfiguration prüfen |
| `/raid banner set title: image:` | Banner hochladen |
| `/raid banner remove title:` | Banner entfernen |

## Raid-Ping einrichten
Wähle mit `/raid-ping set` eine normale Serverrolle. Verwaltete Rollen und @everyone sind nicht zulässig. Normale Raids pingen nur bei konfigurierter Rolle; Test-Raids nie.

## Banner
Wähle den passenden Raid-Titel und lade PNG, JPG, GIF oder WebP bis 10 MB hoch. Bestehende Posts mit passendem Titel werden ebenfalls aktualisiert. Banner werden pro Server gespeichert.

Weitere Module: [CoboDex RSS](./rss.md) und [Logging](./logging.md).
