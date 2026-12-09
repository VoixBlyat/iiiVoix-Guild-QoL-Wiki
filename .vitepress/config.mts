import { defineConfig } from 'vitepress'
export default defineConfig({
  "title": "iiiVoix Guild QoL",
  "description": "Raid Manager documentation",
  "base": "/iiiVoix-Guild-QoL-Wiki/",
  "cleanUrls": false,
  "appearance": "dark",
  "locales": {
    "root": {
      "label": "Deutsch",
      "lang": "de-DE",
      "themeConfig": {
        "nav": [
          {
            "text": "Anleitungen",
            "link": "/README"
          },
          {
            "text": "FAQ",
            "link": "/faq"
          }
        ],
        "sidebar": [
          {
            "text": "Übersicht",
            "items": [
              {
                "text": "Schnellstart",
                "link": "/README"
              },
              {
                "text": "Bot-Funktionen",
                "link": "/bot-funktionen"
              }
            ]
          },
          {
            "text": "Raid Manager",
            "items": [
              {
                "text": "Raids finden",
                "link": "/raids/finden"
              },
              {
                "text": "Anmelden oder abmelden",
                "link": "/raids/anmelden"
              },
              {
                "text": "Whitelist und Bewerbungen",
                "link": "/raids/whitelist-und-bewerbungen"
              },
              {
                "text": "Raid erstellen",
                "link": "/raids/erstellen"
              },
              {
                "text": "Datum und Uhrzeit",
                "link": "/raids/zeiten"
              },
              {
                "text": "Charakter-Emote ändern",
                "link": "/raids/emote-aendern"
              },
              {
                "text": "Raid-Post verstehen",
                "link": "/raids/raid-post"
              },
              {
                "text": "Raid verwalten",
                "link": "/raids/verwaltung"
              },
              {
                "text": "Anmeldestatus und Feedback",
                "link": "/raids/status"
              }
            ]
          },
          {
            "text": "Administration",
            "items": [
              {
                "text": "Admin-Commands",
                "link": "/admin/commands"
              },
              {
                "text": "CoboDex RSS",
                "link": "/admin/rss"
              },
              {
                "text": "Logging",
                "link": "/admin/logging"
              }
            ]
          },
          {
            "text": "Support",
            "items": [
              {
                "text": "FAQ",
                "link": "/faq"
              }
            ]
          }
        ]
      }
    },
    "en": {
      "label": "English",
      "lang": "en-US",
      "link": "/en/",
      "themeConfig": {
        "nav": [
          {
            "text": "Guides",
            "link": "/en/README"
          },
          {
            "text": "FAQ",
            "link": "/en/faq"
          }
        ],
        "sidebar": [
          {
            "text": "Overview",
            "items": [
              {
                "text": "Quick start",
                "link": "/en/README"
              },
              {
                "text": "Bot features",
                "link": "/en/bot-features"
              }
            ]
          },
          {
            "text": "Raid Manager",
            "items": [
              {
                "text": "Find a raid",
                "link": "/en/raids/find-a-raid"
              },
              {
                "text": "Join or leave",
                "link": "/en/raids/join-a-raid"
              },
              {
                "text": "Whitelist and applications",
                "link": "/en/raids/whitelist-and-applications"
              },
              {
                "text": "Create a raid",
                "link": "/en/raids/create-a-raid"
              },
              {
                "text": "Dates and times",
                "link": "/en/raids/date-and-time"
              },
              {
                "text": "Change character emote",
                "link": "/en/raids/change-character-emote"
              },
              {
                "text": "Raid post guide",
                "link": "/en/raids/raid-post"
              },
              {
                "text": "Manage a raid",
                "link": "/en/raids/manage"
              },
              {
                "text": "Sign-up status and feedback",
                "link": "/en/raids/status"
              }
            ]
          },
          {
            "text": "Administration",
            "items": [
              {
                "text": "Admin commands",
                "link": "/en/admin/commands"
              },
              {
                "text": "CoboDex RSS",
                "link": "/en/admin/rss"
              },
              {
                "text": "Logging",
                "link": "/en/admin/logging"
              }
            ]
          },
          {
            "text": "Support",
            "items": [
              {
                "text": "FAQ",
                "link": "/en/faq"
              }
            ]
          }
        ]
      }
    }
  },
  "themeConfig": {
    "search": {
      "provider": "local"
    },
    "socialLinks": [
      {
        "icon": "github",
        "link": "https://github.com/VoixBlyat/iiiVoix-Guild-QoL-Wiki"
      }
    ],
    "footer": {
      "message": "iiiVoix Guild QoL • Raid Manager"
    }
  }
})
