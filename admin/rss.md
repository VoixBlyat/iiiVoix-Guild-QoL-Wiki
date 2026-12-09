# CoboDex RSS

[English](../en/admin/rss.md)

Nur Administratoren auf dem konfigurierten Services-Server können dieses Modul verwenden.

1. `/rss set-channel` ausführen und einen Textkanal auswählen.
2. Mit `/rss status` Kanal, letzten erfolgreichen Abruf und letzten Fehler prüfen.
3. Neue Babel-Updates werden automatisch veröffentlicht; Abruf alle fünf Minuten.

Beim ersten Abruf ohne gespeicherten Feed-Stand wird der neueste Eintrag als Ausgangspunkt gespeichert, nicht als alte Nachricht gepostet. Temporäre Fehler werden beim nächsten Abruf erneut versucht. Prüfe bei Zustellproblemen die Kanalberechtigungen des Bots.

Mit `/rss disable` deaktivierst du das Modul.
