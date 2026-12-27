export interface FaqRun {
  text: string;
  bold: boolean;
  italic: boolean;
  underline: boolean;
  link: string | null;
}

export type FaqBlock =
  | { type: 'p'; runs: FaqRun[] }
  | { type: 'ul' | 'ol'; items: FaqRun[][] }
  | { type: 'img'; src: string }
  | { type: 'gallery'; images: string[] };

export interface FaqCategory {
  id: string;
  title: string;
  sortOrder: number;
}

export interface FaqQuestion {
  id: string;
  categoryId: string;
  sortOrder: number;
  question: string;
  slug: string;
  blocks: FaqBlock[];
}

export const FAQ_CATEGORIES: FaqCategory[] = [
  {
    "id": "6c6a9707-a64e-46ec-ab90-92f48bf3359a",
    "title": "General",
    "sortOrder": 1.0
  },
  {
    "id": "0356c0ca-44eb-46cf-aa68-69587ffd71dc",
    "title": "Shipment",
    "sortOrder": 2.0
  },
  {
    "id": "d3bd89b8-16ed-403f-8615-20368ece5e20",
    "title": "AI",
    "sortOrder": 3.0
  },
  {
    "id": "636ff170-5526-40ae-b486-75b3ac251497",
    "title": "Battery",
    "sortOrder": 4.0
  },
  {
    "id": "d06fb9da-985d-4d6f-afef-8fdf1ae5ef10",
    "title": "Camera & Photo",
    "sortOrder": 5.0
  },
  {
    "id": "077e191d-2f8a-4368-a927-83d47cd9c3c7",
    "title": "WIFI",
    "sortOrder": 6.0
  },
  {
    "id": "f89140bc-7dc2-4fe0-a4f5-a5b6f3f564ae",
    "title": "WiFi & 4G version",
    "sortOrder": 7.0
  },
  {
    "id": "cb-orders-returns-policies",
    "title": "Orders, Returns & Policies",
    "sortOrder": 8.0
  }
];

export const FAQ_QUESTIONS: FaqQuestion[] = [
  {
    "id": "caf6beed-f3dd-4974-bb9f-9b7bcdc507c7",
    "categoryId": "6c6a9707-a64e-46ec-ab90-92f48bf3359a",
    "sortOrder": 1.0,
    "question": "Difference on Wi-Fi Version vs. Wi-Fi + 4G Version?",
    "slug": "difference-on-wi-fi",
    "blocks": [
      {
        "type": "p",
        "runs": [
          {
            "text": "Both versions offer the same AI and system features.",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": " ",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "ul",
        "items": [
          [
            {
              "text": "The ",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            },
            {
              "text": "Wi-Fi version",
              "bold": true,
              "italic": false,
              "underline": false,
              "link": null
            },
            {
              "text": " supports Wi-Fi and Bluetooth, while the ",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            },
            {
              "text": "Wi-Fi + 4G version",
              "bold": true,
              "italic": false,
              "underline": false,
              "link": null
            },
            {
              "text": " also supports 4G LTE with a compatible nano IoT SIM card. ",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            }
          ],
          [
            {
              "text": "Battery life varies by connection type and usage.",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            }
          ]
        ]
      },
      {
        "type": "p",
        "runs": []
      },
      {
        "type": "img",
        "src": "/media/brand/plus-5-tech-specs.webp"
      },
      {
        "type": "p",
        "runs": []
      }
    ]
  },
  {
    "id": "a447cecd-1046-404c-90d7-2f35f60cdec1",
    "categoryId": "6c6a9707-a64e-46ec-ab90-92f48bf3359a",
    "sortOrder": 2.0,
    "question": "What’s the difference between Cryptiva Bits and Cryptiva Bits+?",
    "slug": "what-s-the-77902",
    "blocks": [
      {
        "type": "p",
        "runs": [
          {
            "text": "Both Cryptiva Bits and Cryptiva Bits+ support the same AI features, but Cryptiva Bits+ offers upgraded hardware, including a 4K camera, faster processor, higher screen resolution, dual-band Wi-Fi 6, longer battery life.",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": []
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "For a detailed comparison, please see the image below.",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "img",
        "src": "/media/brand/plus-7-comparison.webp"
      },
      {
        "type": "p",
        "runs": []
      }
    ]
  },
  {
    "id": "fe63c86a-0e85-42fb-b058-2d60205c823e",
    "categoryId": "6c6a9707-a64e-46ec-ab90-92f48bf3359a",
    "sortOrder": 3.0,
    "question": "What languages and symbols are supported by the Cryptiva Bits? ",
    "slug": "what-languages-and",
    "blocks": [
      {
        "type": "p",
        "runs": [
          {
            "text": "The ",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "system language of the device is English",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": ".",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "However, the ",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "AI responses",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": " support the following languages and symbols, which cover most use cases.  If the language you need is not listed, please contact us ",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "\n",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "\n",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "- Languages：",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "\n",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "Albanian, Arabic, Bengali, Chinese (Simplified, Traditional), Croatian, Cyrillic (Russian, Bulgarian, Serbian, Ukrainian, Belarusian, Macedonian, Mongolian), Czech, Danish, Devanagari (Hindi, Sanskrit, Marathi, Nepali), Dutch, English, Estonian, Finnish, French, German, Greek, Hebrew, Hungarian, Italian, Japanese, Korean, Latvian, Lithuanian, Maltese, Malayalam, Norwegian, Polish, Portuguese, Romanian, Slovak, Slovene, Spanish, Swedish, Tibetan, Turkish, Urdu, Vietnamese, Welsh",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "\n",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "\n",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "- Symbols：",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "\n",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "Ancient Scripts, Animals, Emoji, Emoticons, Games and Entertainment, Geometric Shapes, Mathematical Symbols, Weather",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "\n",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "- Unicode/LaTex display support",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "\n",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "We also recommend joining our ",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "WhatsApp (+63 948 146 6045) or Instagram (@cryptivabits)",
            "bold": false,
            "italic": false,
            "underline": true,
            "link": "/contact"
          },
          {
            "text": " community for ready-to-use LaTeX prompts and other useful resources.",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": []
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "💡Language Setting tips:",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "\n",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "If you want the AI to ",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "reply in only one specific language",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": ", you can set this in your ",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "Custom Prompt",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": ":",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "'Please reply in .... only.'",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "\n",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      }
    ]
  },
  {
    "id": "ed199f9a-1b64-42c1-bf6d-55677d0d8312",
    "categoryId": "6c6a9707-a64e-46ec-ab90-92f48bf3359a",
    "sortOrder": 4.0,
    "question": "Do you provide after-sales service? What is the warranty period?",
    "slug": "do-you-provide-after",
    "blocks": [
      {
        "type": "p",
        "runs": [
          {
            "text": "Yes. Cryptiva Bits includes a 1-year warranty. For details, please refer to our ",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "Return, Refund & Warranty Policy",
            "bold": false,
            "italic": false,
            "underline": true,
            "link": "/return-refund-warranty-policy"
          }
        ]
      },
      {
        "type": "p",
        "runs": []
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "For faster support, please join our official ",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "WhatsApp & Instagram support",
            "bold": false,
            "italic": false,
            "underline": true,
            "link": "/contact"
          }
        ]
      },
      {
        "type": "p",
        "runs": []
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "You can also contact us by email at ",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "support@cryptivabits.com",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": "mailto:support@cryptivabits.com"
          },
          {
            "text": ".",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      }
    ]
  },
  {
    "id": "1a571cd3-307e-4868-a6f0-1177507b7b1b",
    "categoryId": "6c6a9707-a64e-46ec-ab90-92f48bf3359a",
    "sortOrder": 5.0,
    "question": "How can I add the Backend Panel to my phone’s Home Screen?",
    "slug": "how-can-i-add-the",
    "blocks": [
      {
        "type": "p",
        "runs": [
          {
            "text": "For quicker access, you can add the ",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "Backend Panel",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": " to your phone’s Home Screen and open it just like an app.",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "First, open the ",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "Backend Panel",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": " in your browser",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "then:",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "ul",
        "items": [
          [
            {
              "text": "iPhone:",
              "bold": true,
              "italic": false,
              "underline": false,
              "link": null
            },
            {
              "text": " Tap ",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            },
            {
              "text": "Share → Add to Home Screen",
              "bold": true,
              "italic": false,
              "underline": false,
              "link": null
            }
          ],
          [
            {
              "text": "Android:",
              "bold": true,
              "italic": false,
              "underline": false,
              "link": null
            },
            {
              "text": " Tap ",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            },
            {
              "text": "⋮→ Install and create shortcut",
              "bold": true,
              "italic": false,
              "underline": false,
              "link": null
            }
          ]
        ]
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "Once added, simply tap the icon on your Home Screen to quickly access the Backend Panel and manage your Cryptiva Bits.",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      }
    ]
  },
  {
    "id": "b74b6cac-5813-4fb6-806b-a3442b875f87",
    "categoryId": "6c6a9707-a64e-46ec-ab90-92f48bf3359a",
    "sortOrder": 6.0,
    "question": "Can two calculators communicate with each other using Chatroom?",
    "slug": "can-two-calculators",
    "blocks": [
      {
        "type": "p",
        "runs": [
          {
            "text": "No. The Chatroom feature does not support direct communication between two or more calculators.",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": []
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "Chatroom is designed for communication between a Cryptiva Bits calculator and the web Chatroom interface. Users can send text or photos from the calculator to the chatroom, and view or reply through the web interface on a phone, tablet, or computer.",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      }
    ]
  },
  {
    "id": "4bbbee90-9086-47ce-b917-d49d7e837fa2",
    "categoryId": "0356c0ca-44eb-46cf-aa68-69587ffd71dc",
    "sortOrder": 1.0,
    "question": "📦 Where do you ship?",
    "slug": "📦-where-do-you-ship",
    "blocks": [
      {
        "type": "p",
        "runs": [
          {
            "text": "We ship to many countries and regions worldwide. Shipping fees are usually around ",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "$5–$25 USD",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": ", depending on the destination & units.",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": []
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "For the most accurate shipping fee and ETA, please add the product to your cart and proceed to checkout. The available options shown at checkout are the final reference.",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": []
      },
      {
        "type": "ul",
        "items": [
          [
            {
              "text": "We do not ship to ",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            },
            {
              "text": "P.O. Boxes, military base",
              "bold": true,
              "italic": false,
              "underline": false,
              "link": null
            },
            {
              "text": " addresses, or similar addresses.",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            }
          ],
          [
            {
              "text": "If you see an unusually high shipping fee, such as ",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            },
            {
              "text": "$99,999",
              "bold": true,
              "italic": false,
              "underline": false,
              "link": null
            },
            {
              "text": ", it means we cannot ship to your location. ",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            }
          ],
          [
            {
              "text": "If shipping fee is ",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            },
            {
              "text": "$66,666 or checkout asks you to contact us,",
              "bold": true,
              "italic": false,
              "underline": false,
              "link": null
            },
            {
              "text": " please join our ",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            },
            {
              "text": "WhatsApp (+63 948 146 6045) or Instagram (@cryptivabits)",
              "bold": false,
              "italic": false,
              "underline": true,
              "link": "/contact"
            },
            {
              "text": " or email us so we can check availability for your address.",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            }
          ]
        ]
      }
    ]
  },
  {
    "id": "0659bac4-8e0c-4569-9465-18b158733c2e",
    "categoryId": "0356c0ca-44eb-46cf-aa68-69587ffd71dc",
    "sortOrder": 2.0,
    "question": "How is the ETA calculated, and how long does delivery take?",
    "slug": "how-is-the-eta",
    "blocks": [
      {
        "type": "p",
        "runs": [
          {
            "text": "Where can I find the ETA? ",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "\n",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "It is shown at the checkout. ",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "\n",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "How is the ETA calculated?",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "Order processing takes up to ",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "48 hours after payment",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": " (order confirmation, packaging, dispatch, and carrier warehouse scanning).",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "\n",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "\n",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "After your order is dispatched, you will receive an email titled \"Cryptiva Bits Tracking Number and Activation Code.",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "\" In tracking, a status such as “Shipment arrived at facility and measured” , means the parcel has been scanned at the carrier warehouse, and the ",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "ETA starts from there",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": ", not from the order or payment date.",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": []
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "All ETAs are shown in ",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "business days",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": ", excluding weekends and public holidays, and are ",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "estimates only",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": ". While most parcels arrive within the estimated ETA, actual delivery times may vary due to customs clearance, local carrier operations, weather, or other factors outside our control.",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": []
      },
      {
        "type": "img",
        "src": "/media/img/74a8a2_25fe95c04f32469da2469d71cc0363af~mv2.png"
      },
      {
        "type": "p",
        "runs": []
      }
    ]
  },
  {
    "id": "5740e421-7e4b-4703-96e9-d5cc4b1102a0",
    "categoryId": "0356c0ca-44eb-46cf-aa68-69587ffd71dc",
    "sortOrder": 3.0,
    "question": "When will my order dispatch/ receive a tracking/Manual?",
    "slug": "when-will-my-order",
    "blocks": [
      {
        "type": "p",
        "runs": [
          {
            "text": "Normally, after payment, order processing takes ",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "up to 48h",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": " (including order confirmation, packaging and dispatch, and scanning into the carrier warehouse). ",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": []
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "Once your order has been dispatched, we will send you an email titled ",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "'Cryptiva Bits tracking number & activation code'",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": ",",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": " ",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "containing:",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "ul",
        "items": [
          [
            {
              "text": "tracking number & link",
              "bold": true,
              "italic": false,
              "underline": false,
              "link": null
            }
          ],
          [
            {
              "text": "manual password,",
              "bold": true,
              "italic": false,
              "underline": false,
              "link": null
            },
            {
              "text": " ",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            }
          ],
          [
            {
              "text": "activation code for a 365-Day AI Plan",
              "bold": true,
              "italic": false,
              "underline": false,
              "link": null
            },
            {
              "text": ".",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            }
          ]
        ]
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "Please remember to check your inbox (and spam folder) for this email.",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": []
      },
      {
        "type": "p",
        "runs": []
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "When you open the tracking page, you can find:",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "4PX Order No.",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": " — your 4PX tracking number",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "Tracking No.",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": " — your local carrier tracking number",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "Service provider information",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": " — local carrier contact information or website",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "img",
        "src": "/media/img/74a8a2_62a37011a5b74410957e9c7d6771fe75~mv2.png"
      },
      {
        "type": "p",
        "runs": []
      }
    ]
  },
  {
    "id": "7d4df15a-d469-4846-a3e8-0af0f35f95d9",
    "categoryId": "0356c0ca-44eb-46cf-aa68-69587ffd71dc",
    "sortOrder": 4.0,
    "question": "Does the product include customs duties? ",
    "slug": "does-the-product",
    "blocks": [
      {
        "type": "p",
        "runs": [
          {
            "text": "Yes, usually customs duties are included, so you won’t need to pay extra. ",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "\n",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "(Except Indonesia, Angola, Serbia)",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "\n",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      }
    ]
  },
  {
    "id": "eb50846a-256b-473f-aeaf-0db16e66d980",
    "categoryId": "0356c0ca-44eb-46cf-aa68-69587ffd71dc",
    "sortOrder": 5.0,
    "question": "Do you offer any extra faster shipping option?",
    "slug": "do-you-offer-any",
    "blocks": [
      {
        "type": "p",
        "runs": [
          {
            "text": "Gernally No. The shipping options currently shown at checkout are already the fastest delivery options we can provide.",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "\n",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "ul",
        "items": [
          [
            {
              "text": "For customers in the US, we offer ",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            },
            {
              "text": "UPS Express Shipping",
              "bold": true,
              "italic": false,
              "underline": false,
              "link": null
            },
            {
              "text": " with an estimated delivery time of ",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            },
            {
              "text": "3–4 business days",
              "bold": true,
              "italic": false,
              "underline": false,
              "link": null
            },
            {
              "text": ". Shipping rates start at ",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            },
            {
              "text": "USD 65",
              "bold": true,
              "italic": false,
              "underline": false,
              "link": null
            },
            {
              "text": ". Since this shipping option requires manual processing, please join our ",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            },
            {
              "text": "WhatsApp (+63 948 146 6045) or Instagram (@cryptivabits)",
              "bold": true,
              "italic": false,
              "underline": true,
              "link": "/contact"
            },
            {
              "text": " and contact the admin to place your order.",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            },
            {
              "text": "\n",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            }
          ],
          [
            {
              "text": "If you urgently need faster delivery, you may consider using a forwarding service. However, once the parcel is delivered to the address provided by the forwarding company, the order will be considered delivered. Any further shipment from the forwarding company to your final address must be arranged and handled directly between you and the forwarding company.",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            }
          ]
        ]
      }
    ]
  },
  {
    "id": "8dc2b7d7-6588-437f-9798-7b35a3abd013",
    "categoryId": "0356c0ca-44eb-46cf-aa68-69587ffd71dc",
    "sortOrder": 6.0,
    "question": "My tracking has not updated for several days. Is this normal?",
    "slug": "my-tracking-has-not",
    "blocks": [
      {
        "type": "p",
        "runs": [
          {
            "text": "Yes, this can happen during international shipping.",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": []
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "We actively monitor customer shipments and may follow up with the carrier if tracking has not updated for a period of time. ",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "Please kindly allow a few more ",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "business days",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": " for the next update. Delivery progress may vary due to carrier operations, customs, flight availability, weather, or other processes outside our control.",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": []
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "Thank you for your patience and understanding. You can also open your tracking link to check the latest status and local carrier information.",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      }
    ]
  },
  {
    "id": "c663dff3-5e4d-483b-be97-361254e5b134",
    "categoryId": "0356c0ca-44eb-46cf-aa68-69587ffd71dc",
    "sortOrder": 7.0,
    "question": "Can I change my shipping address after placing an order?",
    "slug": "can-i-change-my",
    "blocks": [
      {
        "type": "p",
        "runs": [
          {
            "text": "If your order has not been dispatched yet, please contact us as soon as possible with your order number and the correct address.",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": []
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "Once the order has been dispatched and you have received the shipping email, we can no longer change the address from our side.",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": []
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "After that, please wait until the parcel reaches your local carrier, then contact the local carrier directly with your tracking number to request an address update, pickup arrangement, or delivery instruction change.",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      }
    ]
  },
  {
    "id": "ac127993-62a0-41d9-b7e5-b601e566c08e",
    "categoryId": "0356c0ca-44eb-46cf-aa68-69587ffd71dc",
    "sortOrder": 8.0,
    "question": "What if delivery fails and the parcel is returned to the sender?",
    "slug": "what-if-delivery",
    "blocks": [
      {
        "type": "p",
        "runs": [
          {
            "text": "If tracking shows “return to sender,” please contact your ",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "local carrier immediately",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": " with your tracking number. The fastest solution is to ask them whether the parcel can still be picked up, held, or stopped before it is returned.",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": []
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "Please note that not all regions support return or redelivery service. For many international shipments, if the parcel is returned to an overseas facility, it may be abandoned or destroyed by the carrier and may not be recoverable.",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": []
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "If redelivery is still possible, we may help arrange it, but it can take extra time and may require additional handling and shipping fees, depending on the carrier and the reason for the failed delivery.",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": []
      },
      {
        "type": "img",
        "src": "/media/img/74a8a2_62a37011a5b74410957e9c7d6771fe75~mv2.png"
      },
      {
        "type": "p",
        "runs": []
      }
    ]
  },
  {
    "id": "5d3e88fe-369d-469d-a840-23810cbd4771",
    "categoryId": "0356c0ca-44eb-46cf-aa68-69587ffd71dc",
    "sortOrder": 9.0,
    "question": "What should I do if tracking shows delivered, but I did not receive the package?",
    "slug": "what-should-i-do-if",
    "blocks": [
      {
        "type": "p",
        "runs": [
          {
            "text": "Once the local carrier marks a package as delivered, the order is generally considered delivered.",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "However, in some countries, carriers may mark packages as delivered before the actual delivery is completed, and the package may arrive later.",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": []
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "Please ",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "contact your local carrier first",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": " with your tracking number to confirm the actual delivery status and request proof of delivery, such as a delivery photo or scan location.",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": []
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "We also recommend checking your mailbox, front desk, parcel locker, or neighbors in case someone has received the package on your behalf.",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "\n",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "img",
        "src": "/media/img/74a8a2_62a37011a5b74410957e9c7d6771fe75~mv2.png"
      },
      {
        "type": "p",
        "runs": []
      }
    ]
  },
  {
    "id": "f550ef3b-3b41-491b-a48c-10aa6e533d34",
    "categoryId": "0356c0ca-44eb-46cf-aa68-69587ffd71dc",
    "sortOrder": 10.0,
    "question": "How should I report delivery damage?",
    "slug": "how-should-i-report",
    "blocks": [
      {
        "type": "p",
        "runs": [
          {
            "text": "Please contact us within ",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "48 hours of confirmed delivery",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": " and include your ",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "order number",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": ".",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": []
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "For delivery damage claims, we may require a ",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "single continuous, unedited unboxing video",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": " showing the full process: the outer package, any visible damage, opening the package, internal packaging, and the product condition.",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": []
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "Photos can be included as extra evidence, but photos alone are ",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "not",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": " enough for a damage claim. Claims may not be approved if the required video is missing or the package condition cannot be verified.\n\nFor more details, please refer to our ",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "shipping policy.",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": "/shipping-policy"
          }
        ]
      }
    ]
  },
  {
    "id": "2b3a20c0-2800-492d-8880-c3174efb7735",
    "categoryId": "d3bd89b8-16ed-403f-8615-20368ece5e20",
    "sortOrder": 1.0,
    "question": "❓ Which AI models are currently supported on Cryptiva Bits?",
    "slug": "❓-which-ai-models",
    "blocks": [
      {
        "type": "p",
        "runs": [
          {
            "text": "Cryptiva Bits supports a wide range of advanced AI models, giving users flexibility to choose different models based on reasoning depth, speed, and complexity.",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "ul",
        "items": [
          [
            {
              "text": "GPT-6.3 Astra (expensive)",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            }
          ],
          [
            {
              "text": "GPT-6.2 Sol (default)",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            }
          ],
          [
            {
              "text": "GPT-6.1 Terra",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            }
          ],
          [
            {
              "text": "GPT-6 Luna (free-365 Day AI Plan user)",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            }
          ],
          [
            {
              "text": "Claude Fable 5.2 (expensive)",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            }
          ],
          [
            {
              "text": "Claude Opus 5.5",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            }
          ],
          [
            {
              "text": "Claude Sonnet 5.5",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            }
          ],
          [
            {
              "text": "Claude Haiku 5.5 (free-365 Day AI Plan user)",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            }
          ],
          [
            {
              "text": "Gemini 4 Neon",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            }
          ],
          [
            {
              "text": "Gemini 4 Carbon",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            }
          ],
          [
            {
              "text": "Gemini 4 Argon",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            }
          ],
          [
            {
              "text": "Gemini 4 Hydrogen",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            }
          ],
          [
            {
              "text": "Gemini 3.8 Flash",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            }
          ],
          [
            {
              "text": "kimi K3.1 Pro",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            }
          ],
          [
            {
              "text": "Kimi K3",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            }
          ],
          [
            {
              "text": "Qwen 3.8 Max",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            }
          ],
          [
            {
              "text": "Qwen 3.8 flash (free-365 Day AI Plan user)",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            }
          ],
          [
            {
              "text": "Grok 4.7",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            }
          ],
          [
            {
              "text": "MiMo v2.6 Pro",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            }
          ],
          [
            {
              "text": "Deepseek-v4.1-flash (free-365 Day AI Plan user)",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            }
          ]
        ]
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "\n",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "Or your own custom model via API key",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": []
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "If you are interested in the exact credit cost for each model, please refer to the official pricing pages for each model provider.",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": []
      }
    ]
  },
  {
    "id": "d852f937-5160-4a26-a084-4c84026977e2",
    "categoryId": "d3bd89b8-16ed-403f-8615-20368ece5e20",
    "sortOrder": 2.0,
    "question": "How is the AI service priced? ",
    "slug": "how-is-the-ai",
    "blocks": [
      {
        "type": "p",
        "runs": [
          {
            "text": "Cryptiva Bits uses a credit-based AI access system:",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "ol",
        "items": [
          [
            {
              "text": "365-Day AI Plan:",
              "bold": true,
              "italic": false,
              "underline": false,
              "link": null
            },
            {
              "text": " $20 USD / 365 days, includes 2,000 credits (Text query ≈ 1–1 credits · Image query ≈ 1–2 credits). Free basic models remain available during the active period.",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            }
          ],
          [
            {
              "text": "500 AI Credits:",
              "bold": true,
              "italic": false,
              "underline": false,
              "link": null
            },
            {
              "text": " $5 USD one-time purchase, valid for 365 days.",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            }
          ],
          [
            {
              "text": "2,200 AI Credits:",
              "bold": true,
              "italic": false,
              "underline": false,
              "link": null
            },
            {
              "text": " $25 USD one-time purchase, valid for 365 days.",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            }
          ],
          [
            {
              "text": "Bring Your Own API:",
              "bold": true,
              "italic": false,
              "underline": false,
              "link": null
            },
            {
              "text": " Use your own API key and pay your API provider directly.",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            }
          ]
        ]
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "Credit usage depends on the selected model, reasoning level and request complexity. We are unable to estimate it or provide a range for this.",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "/pricing-plans/list",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": "/pricing-plans/list"
          }
        ]
      },
      {
        "type": "p",
        "runs": []
      },
      {
        "type": "p",
        "runs": []
      }
    ]
  },
  {
    "id": "847ca3f0-5b64-474e-b5f3-411365f893b6",
    "categoryId": "d3bd89b8-16ed-403f-8615-20368ece5e20",
    "sortOrder": 3.0,
    "question": "Can you test Cryptiva Bits with my questions before I buy it? can it answer other subjects?",
    "slug": "can-you-test-cryptiva-bits",
    "blocks": [
      {
        "type": "p",
        "runs": [
          {
            "text": "We totally understand that you’d like to test Cryptiva Bits’s abilities 😊. Since we’re a small team, we aren’t able to provide custom answers for every question. ",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "You may wanna check our ",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "our Contact page ",
            "bold": true,
            "italic": false,
            "underline": true,
            "link": "/contact"
          },
          {
            "text": "channel or join our ",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "WhatsApp (+63 948 146 6045) or Instagram (@cryptivabits)",
            "bold": true,
            "italic": false,
            "underline": true,
            "link": "https://wa.me/639481466045"
          },
          {
            "text": " to view the demo.",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": []
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "Here’s what you may want to know:",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "Cryptiva Bits sends your questions to the ",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "selected AI model ",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "rather than generating answers independently. Results depend on the model, input quality, and request settings. ",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "You can try the supported models through their respective services to get a general idea of their capabilities. ",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "No matter what the subject ",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "- mathematics, physics, chemistry, engineering, electronics",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": []
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "What makes Cryptiva Bits special is its built-in camera, enhanced with algorithms to capture your questions clearly and send them to the AI.",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": []
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "How it works:",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "📸 Snap a photo with Cryptiva Bits",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "→ 📤Cryptiva Bits send it to AI",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "→ 🤖 AI generates a step-by-step answer ",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "→ 📟 Displayed right on Cryptiva Bits.",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      }
    ]
  },
  {
    "id": "46e2c888-c832-4c93-be5c-28c1818f9b61",
    "categoryId": "d3bd89b8-16ed-403f-8615-20368ece5e20",
    "sortOrder": 4.0,
    "question": "Is this ChatGPT or ChatGPT Plus?  If I have a ChatGPT Plus subscription, can I use it on Cryptiva Bits?",
    "slug": "is-this-chatgpt-or",
    "blocks": [
      {
        "type": "p",
        "runs": [
          {
            "text": "No.ChatGPT Plus only works in ChatGPT. It does not work on Cryptiva Bits.",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "ChatGPT and the OpenAI API are two different OpenAI products, and they are billed separately.",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": []
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "If you want to use your own model on Cryptiva Bits, you need your own API key.",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "This depends on whether your AI provider gives you API access. Please check the provider’s official documentation or contact the provider directly.",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      }
    ]
  },
  {
    "id": "6798da66-7a0a-48cf-a5ba-1aa91a19bf88",
    "categoryId": "d3bd89b8-16ed-403f-8615-20368ece5e20",
    "sortOrder": 5.0,
    "question": "Can AI responses be displayed in 4 lines? Why is the text so large?",
    "slug": "can-ai-responses-be",
    "blocks": [
      {
        "type": "p",
        "runs": [
          {
            "text": "No. ",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "Cryptiva Bits displays 2 lines of text, while Cryptiva Bits+ displays 3 lines.",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": " The text size cannot be reduced further due to the limited screen resolution. The current text size is necessary to ensure clear readability, stable rendering, and support for all available languages and symbols.",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": []
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "If you saw earlier demo versions with more than two lines of text, that was because those systems supported far fewer characters and symbols, which allowed more lines to be shown on the screen.",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      }
    ]
  },
  {
    "id": "cbc85c63-75c4-49ae-9c15-c59aad53e5fd",
    "categoryId": "d3bd89b8-16ed-403f-8615-20368ece5e20",
    "sortOrder": 6.0,
    "question": "Can the calculator solve graphing problems? Like drawing them.",
    "slug": "can-the-calculator",
    "blocks": [
      {
        "type": "p",
        "runs": [
          {
            "text": "Yes, with latex on. ",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "And you are more than welcome to join our WhatsApp & Instagram support. There are the latex and other prompts specifically for the users.",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      }
    ]
  },
  {
    "id": "5592d79f-77f1-4beb-8a15-4f1f85181fbf",
    "categoryId": "d3bd89b8-16ed-403f-8615-20368ece5e20",
    "sortOrder": 7.0,
    "question": "Why is my AI reply stuck on “thinking”?",
    "slug": "why-is-my-ai-reply",
    "blocks": [
      {
        "type": "p",
        "runs": [
          {
            "text": "This usually depends on several factors:",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": []
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "1. The model reasoning level you are using",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "Higher Reasoning Levels generally take longer to process than lower levels. Off provides the fastest response, while High and Max may require more processing time. Different AI models may also vary in response speed.",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "\n",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "\n",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "2. AI provider server load",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": [
          {
            "text": " Cryptiva Bits forwards AI requests to the selected AI provider very quickly, usually within about one second. In many cases, longer waiting times are caused by the AI provider’s server load, high request volume, or temporary resource allocation delays. This is more common during peak usage periods and may affect some models more than others.",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": []
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "3. The difficulty of the question",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "ol",
        "items": [
          [
            {
              "text": "If the problem is complex, long, or requires more reasoning, ",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            }
          ],
          [
            {
              "text": "Or using the last 5 conversation memories",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            }
          ],
          [
            {
              "text": "Or the custom prompt is quite complex or has relatively strict requirements.",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            }
          ]
        ]
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "The AI will need more time to generate a response; clearing conversation memory and adjusting the custom prompt may help. ",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": []
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "4. Your photo quality",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "If the photo is blurry, unclear, too far away, or poorly lit, the AI may have trouble recognizing the content. This can cause the response to take much longer, or get stuck in thinking. You can check the Backend Panel to see whether the photo you captured is clear.",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "\n",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "5. Your network connection",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "A weak or unstable internet connection can also slow down the response or cause the process to appear stuck. You can check the Backend Panel to see if your message was sent to the AI and if the AI provided a response. If there is a response displayed on the Backend Panel but nothing appears on the calculator, it indicates that the calculator has disconnected from the internet.",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": []
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "What we recommend:",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "ul",
        "items": [
          [
            {
              "text": "Make sure your photo is clear, steady, and well lit",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            }
          ],
          [
            {
              "text": "Try a simpler question first to test",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            }
          ],
          [
            {
              "text": "Try a lower reasoning level if you want faster replies, or try switching to a model from a different AI provider.",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            }
          ],
          [
            {
              "text": "Check whether your network connection is stable",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            }
          ],
          [
            {
              "text": "Adjust the prompt, and clear the chat memory",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            }
          ]
        ]
      },
      {
        "type": "p",
        "runs": []
      }
    ]
  },
  {
    "id": "0734f034-fda9-4d4e-96f7-361a68e2135e",
    "categoryId": "d3bd89b8-16ed-403f-8615-20368ece5e20",
    "sortOrder": 8.0,
    "question": "Can I train the AI, or how do I upload files to the AI ​​as context?",
    "slug": "can-i-train-the-ai",
    "blocks": [
      {
        "type": "p",
        "runs": [
          {
            "text": "You can customize AI responses using Custom Prompts, Online Search, and Upload Files to AI.",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": []
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "1. Custom Prompts & Online Search",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "Enable Online Search and use Custom Prompts to guide how the AI searches and responds. You can also provide reference materials through public links, such as GitHub or Pastebin.",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": []
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "2. Upload PDF Files to AI ",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "Uploaded PDFs can be uploaded and included with every AI request. Use Custom Prompts to guide how the AI uses the content. For lengthy documents, avoid setting the Reasoning Level too low, as the AI may respond before fully processing the content.",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": []
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "3. Custom Models Preset & API Keys",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "You can connect your own AI model using an API key. OpenAI, Google, and Anthropic have preset endpoints. For other providers, such as OpenRouter, select Other and enter the provider's API endpoint.",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      }
    ]
  },
  {
    "id": "2c134a94-5d37-4027-83f7-dfb6047b9cbe",
    "categoryId": "d3bd89b8-16ed-403f-8615-20368ece5e20",
    "sortOrder": 9.0,
    "question": "What’s the difference between credit-based models and free models? ",
    "slug": "what-s-the",
    "blocks": [
      {
        "type": "p",
        "runs": [
          {
            "text": "We offer a wide range of AI models from different providers, each with different capabilities and credit costs.",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "ul",
        "items": [
          [
            {
              "text": "Free Models: ",
              "bold": true,
              "italic": false,
              "underline": false,
              "link": null
            },
            {
              "text": "Models labeled \"Free\" are available to 365-Day AI Plan users without consuming AI credits.",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            }
          ],
          [
            {
              "text": "Other Platform Models:",
              "bold": true,
              "italic": false,
              "underline": false,
              "link": null
            },
            {
              "text": " AI credits are deducted based on the selected model and actual usage. This also applies to free-labeled models when used without an active 365-Day AI Plan.",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            }
          ]
        ]
      }
    ]
  },
  {
    "id": "a7e18779-36e6-4072-b47e-aacb7f54e90d",
    "categoryId": "d3bd89b8-16ed-403f-8615-20368ece5e20",
    "sortOrder": 10.0,
    "question": "Why didn’t my 365-Day AI Plan add credits to my account?",
    "slug": "why-didn-t-my-365-day",
    "blocks": [
      {
        "type": "p",
        "runs": [
          {
            "text": "Only one 365-Day AI Plan can be active within a 365-day period.",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "\n",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "If you already have an active 365-Day AI Plan and purchase another one, the new plan will not add credits immediately.",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "The 2,000 credits from the newly purchased plan will be automatically issued at the start of the next plan cycle - once your current plan ends. As said, the newly purchased plan ",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "will extend the active period",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": " of your Plan, which you can see in your ",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "backend panel under the credits’ active time",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": ".",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": []
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "If you need additional credits during an active plan, please purchase 500 or 2,200 AI credits, which are added instantly to your account.",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      }
    ]
  },
  {
    "id": "f199e757-c03c-46ba-b14b-9e12491faebd",
    "categoryId": "d3bd89b8-16ed-403f-8615-20368ece5e20",
    "sortOrder": 11.0,
    "question": "What happens if I run out of credits? ",
    "slug": "what-happens-if-i",
    "blocks": [
      {
        "type": "p",
        "runs": [
          {
            "text": "To enjoy our platform models, you will need to have an AI Plan or AI credits. If you’re a 365-Day AI Plan user, once your credits run out, you can keep using the free model without interruption!",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": []
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "If your credit balance becomes negative, the AI service will be temporarily disabled.",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "You must purchase additional credits to clear the negative balance before you can continue using the service.",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      }
    ]
  },
  {
    "id": "99506b4a-8fa3-45c6-b105-31c632c6f8c5",
    "categoryId": "d3bd89b8-16ed-403f-8615-20368ece5e20",
    "sortOrder": 12.0,
    "question": "Does it require an internet connection to use AI features?",
    "slug": "does-it-require-an",
    "blocks": [
      {
        "type": "p",
        "runs": [
          {
            "text": "Yes. Without internet access, it can still be used as a standard calculator and Offline file features.",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      }
    ]
  },
  {
    "id": "64723592-5ff9-4dcc-aef0-7408478e5eb2",
    "categoryId": "636ff170-5526-40ae-b486-75b3ac251497",
    "sortOrder": 1.0,
    "question": "🔋What is the battery life and charging method?",
    "slug": "🔋what-is-the-battery",
    "blocks": [
      {
        "type": "p",
        "runs": [
          {
            "text": "Charging: Type-C charging port (5V1A)",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": []
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "Cryptiva Bits+: ",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "Battery life: ",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "ul",
        "items": [
          [
            {
              "text": "Regular calculator mode: up to 19.5 hours continuous use, ",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            }
          ],
          [
            {
              "text": "WiFi mode: up to 6 continuous hours. ",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            }
          ],
          [
            {
              "text": "Bluetooth/4G mode: up to 8 continuous hours.",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            }
          ]
        ]
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "Cryptiva Bits:",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "Battery life: ",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "ul",
        "items": [
          [
            {
              "text": "Regular calculator mode: up to 16.5 hours continuous use, ",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            }
          ],
          [
            {
              "text": "WiFi mode: up to 5 continuous hours. ",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            }
          ],
          [
            {
              "text": "Bluetooth/4G mode: up to 10 continuous hours.",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            }
          ]
        ]
      }
    ]
  },
  {
    "id": "eafa262a-bad9-4dae-ae08-21f4c0529e57",
    "categoryId": "636ff170-5526-40ae-b486-75b3ac251497",
    "sortOrder": 2.0,
    "question": "How long does the built-in battery take to charge?",
    "slug": "how-long-does-the",
    "blocks": [
      {
        "type": "p",
        "runs": [
          {
            "text": "2-3 hours",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": ", red light means charging, green light means fully charged.",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      }
    ]
  },
  {
    "id": "38e8a0e3-6c5d-45f9-bb17-749b47c7f430",
    "categoryId": "636ff170-5526-40ae-b486-75b3ac251497",
    "sortOrder": 3.0,
    "question": "Why is the battery indicator inaccurate or why does it sometimes jump a lot?",
    "slug": "why-is-the-battery",
    "blocks": [
      {
        "type": "p",
        "runs": [
          {
            "text": "The battery indicator on the device is based on a simple voltage-checking algorithm, so it is only an estimate and not a precise battery measurement.",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": []
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "Because of this, the battery percentage may change suddenly when the ",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "device powers on, powers off, or opens the camera",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": " that temporarily affect battery voltage. This kind of voltage fluctuation is normal, and it can make the battery indicator appear to jump.",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": []
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "After the device is used normally for a short time and the battery voltage becomes stable again, the battery indicator will usually return to a more accurate level.",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      }
    ]
  },
  {
    "id": "ebee2cfa-b9fc-4204-af8b-2f8fa45a1a85",
    "categoryId": "636ff170-5526-40ae-b486-75b3ac251497",
    "sortOrder": 4.0,
    "question": "Why does my device shut down, flicker, or behave unstable after powering on?",
    "slug": "why-does-my-device",
    "blocks": [
      {
        "type": "p",
        "runs": [
          {
            "text": "Shutdowns, screen flickering, camera errors, restarts, or failure to power on are usually related to an insufficient or unstable power supply.",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "Please fully charge the device with ",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "USB-C 5V/1A",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": " until light turns green before testing.",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "\n",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "Low battery, unsupported batteries, or insufficient charging may cause unstable behavior under load. If the issue continues after using the correct power source and fully charging the device, please contact us with your order number and a short video showing the issue.",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "\n",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "\n",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "WiFi Version（Xtar 1620mWh AAA Required) · Available: Use Xtar AAA 1.5V 1620mWh rechargeable lithium batteries and charge it fully.",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      }
    ]
  },
  {
    "id": "5d91c992-70c5-4fa0-8201-0952d75626e4",
    "categoryId": "636ff170-5526-40ae-b486-75b3ac251497",
    "sortOrder": 5.0,
    "question": "Why can’t Cryptiva Bits Wi-Fi (XTAR 1620mWh AAA Required) use standard alkaline batteries?",
    "slug": "why-can-t-cryptiva-bits-wi",
    "blocks": [
      {
        "type": "p",
        "runs": [
          {
            "text": "The WiFi Version requires a stable power supply for WiFi connection, camera use, and AI processing.",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": []
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "Please use ",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "XTAR AAA 1.5V 1620mWh rechargeable lithium batteries",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": ". Standard alkaline batteries, NiMH or other lithium batteries may cause power failure, shutdowns, camera errors, WiFi instability, system restarts, or failure to power on.",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": []
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "Battery-related issues caused by unsupported or unstable batteries are not considered product defects. For troubleshooting or warranty review, customers may be required to test the device with the recommended batteries first.",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": []
      },
      {
        "type": "p",
        "runs": []
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "Wi-Fi (XTAR 1620mWh AAA Required) Version · Built-in Rechargeable & XTAR AAA Available",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "Both the Built-in Battery and XTAR 1620mWh AAA Versions are available for purchase with full warranty coverage and after-sales support.",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      }
    ]
  },
  {
    "id": "3903b13a-a00d-4872-a752-1b4e6342e89e",
    "categoryId": "d06fb9da-985d-4d6f-afef-8fdf1ae5ef10",
    "sortOrder": 1.0,
    "question": "My photos are blurry or unclear. What should I do?",
    "slug": "my-photos-are-blurry",
    "blocks": [
      {
        "type": "p",
        "runs": [
          {
            "text": "Clear photos depend on stability, lighting, distance, and practice. Most issues are caused by movement or the shooting environment.",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "How to take pics",
            "bold": true,
            "italic": false,
            "underline": true,
            "link": null
          }
        ]
      },
      {
        "type": "ol",
        "items": [
          [
            {
              "text": "When the screen shows ",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            },
            {
              "text": "“Hold still”",
              "bold": true,
              "italic": false,
              "underline": false,
              "link": null
            },
            {
              "text": ", keep the calculator steady until capture is complete. We recommend using a stable support point, such as resting your elbow on the desk or holding the device with both hands, instead of holding it mid-air.",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            }
          ],
          [
            {
              "text": "Proper distance and sufficient lighting will improve clarity. Poor lighting may cause blur, slow autofocus, or unclear details. Also, make sure the lens is not blocked.",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            }
          ],
          [
            {
              "text": "Photo Preview & Live Preview: in Setting → Advanced → Camera Settings. Both features help you check the captured area, but it cannot improves photo clarity or prevents blur caused by hand movement.",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            }
          ]
        ]
      },
      {
        "type": "ul",
        "items": [
          [
            {
              "text": "Photo Preview: Check the captured area after taking a photo and retake it if needed. ",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            }
          ],
          [
            {
              "text": "Live Preview: Check the captured area before taking a photo. Live Preview significantly increases battery consumption.",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            }
          ]
        ]
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "Camera setting",
            "bold": true,
            "italic": false,
            "underline": true,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "You can also adjust the camera settings in ",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "Setting → Advanced → Camera Settings",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": ":",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "ul",
        "items": [
          [
            {
              "text": "Resolution:",
              "bold": true,
              "italic": false,
              "underline": false,
              "link": null
            },
            {
              "text": " The default is ",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            },
            {
              "text": "4K",
              "bold": true,
              "italic": false,
              "underline": false,
              "link": null
            },
            {
              "text": "(Cryptiva Bits+)/",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            },
            {
              "text": "2K",
              "bold": true,
              "italic": false,
              "underline": false,
              "link": null
            },
            {
              "text": "(Cryptiva Bits). If the photo is not clear enough, try a higher-resolution image. Higher resolutions also provide a larger field of view but are more sensitive to hand movement. See the comparison below.",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            }
          ],
          [
            {
              "text": "Compression",
              "bold": true,
              "italic": false,
              "underline": false,
              "link": null
            },
            {
              "text": ": Default is Level 3. Higher levels apply more compression, reducing file size and upload time, but may lose image detail. Lower levels or Off for less compression. ",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            },
            {
              "text": "Higher levels are not recommended.",
              "bold": true,
              "italic": false,
              "underline": false,
              "link": null
            }
          ],
          [
            {
              "text": "Anti-Shake:",
              "bold": true,
              "italic": false,
              "underline": false,
              "link": null
            },
            {
              "text": " The default is ",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            },
            {
              "text": "Level 1",
              "bold": true,
              "italic": false,
              "underline": false,
              "link": null
            },
            {
              "text": ". If hand movement is causing blurry photos, first make sure to ",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            },
            {
              "text": "hold the calculator still until capture is complete",
              "bold": true,
              "italic": false,
              "underline": false,
              "link": null
            },
            {
              "text": ". You can also gradually increase the Anti-Shake level from ",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            },
            {
              "text": "1 to 5",
              "bold": true,
              "italic": false,
              "underline": false,
              "link": null
            },
            {
              "text": " to see which setting works best.",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            },
            {
              "text": "\n",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            }
          ]
        ]
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "We recommend changing ",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "one setting at a time",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": " and taking a few test photos to find the best setting for your shooting environment. ",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": []
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "Other tips",
            "bold": true,
            "italic": false,
            "underline": true,
            "link": null
          }
        ]
      },
      {
        "type": "ul",
        "items": [
          [
            {
              "text": "Practicing in ",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            },
            {
              "text": "Chatroom",
              "bold": true,
              "italic": false,
              "underline": false,
              "link": null
            },
            {
              "text": " can help you test without unnecessary AI credit usage. ",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            }
          ],
          [
            {
              "text": "We don't recommend taking a full A4 page. It often works better to ",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            },
            {
              "text": "split it into 4-6 sections ",
              "bold": true,
              "italic": false,
              "underline": false,
              "link": null
            },
            {
              "text": "and take several photos instead (You can send up to 10 photos per message.). If you want to capture a wider range, you can try shooting slightly from the side of the paper.",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            }
          ]
        ]
      },
      {
        "type": "p",
        "runs": []
      },
      {
        "type": "gallery",
        "images": [
          "/media/brand/faq-resolution-comp.webp",
          "/media/img/74a8a2_f3cf98e1297f44fa84f31af2e21a7af5~mv2.webp"
        ]
      },
      {
        "type": "p",
        "runs": []
      },
      {
        "type": "p",
        "runs": []
      }
    ]
  },
  {
    "id": "d2092f13-20f2-492c-92d3-2c68a1efab4a",
    "categoryId": "d06fb9da-985d-4d6f-afef-8fdf1ae5ef10",
    "sortOrder": 2.0,
    "question": "How do I know if I captured everything in the photo?",
    "slug": "how-do-i-know-if-i",
    "blocks": [
      {
        "type": "p",
        "runs": [
          {
            "text": "To check whether your photos are captured and recognized correctly, you can:",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "ul",
        "items": [
          [
            {
              "text": "Use Live Preview & Photo Preview:",
              "bold": true,
              "italic": false,
              "underline": false,
              "link": null
            },
            {
              "text": " Live Preview lets you check the approximate shooting area before taking a photo, while Photo Preview lets you review it after capture. Both show only a rough preview, not the full image quality. Go to Setting → Advanced → Camera Settings → Preview / Live Preview to enable them.",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            }
          ],
          [
            {
              "text": "Use a Custom Prompt",
              "bold": true,
              "italic": false,
              "underline": false,
              "link": null
            },
            {
              "text": ": Ask the AI to describe what it sees, such as “Please repeat exactly what you can see in the image,” to help verify image recognition.",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            }
          ],
          [
            {
              "text": "Check the Original Photo",
              "bold": true,
              "italic": false,
              "underline": false,
              "link": null
            },
            {
              "text": ": View the full captured image in Backend Panel → Message.",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            }
          ]
        ]
      }
    ]
  },
  {
    "id": "a4293bf0-209e-49c2-874f-22149e8e6336",
    "categoryId": "d06fb9da-985d-4d6f-afef-8fdf1ae5ef10",
    "sortOrder": 3.0,
    "question": "Can I take a photo of the entire A4 page?",
    "slug": "can-i-take-a-photo",
    "blocks": [
      {
        "type": "p",
        "runs": [
          {
            "text": "It is ",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "not recommended",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": " to capture the entire A4 page in a single photo.",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "This may cause:",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "ul",
        "items": [
          [
            {
              "text": "Blurry edges",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            }
          ],
          [
            {
              "text": "Reduced clarity for small text or handwriting",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            }
          ]
        ]
      },
      {
        "type": "p",
        "runs": []
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "👉 Recommended approach:",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "Split the A4 page into",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": " 4-6 sections",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": " and take several photos for better recognition accuracy. You can send ",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "up to 10",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": " photos per message and send them all together to the AI. The AI can analyze the photos together in one message.",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      }
    ]
  },
  {
    "id": "315e864b-e77f-49e8-9364-f38be04824c9",
    "categoryId": "d06fb9da-985d-4d6f-afef-8fdf1ae5ef10",
    "sortOrder": 4.0,
    "question": " Why does auto focus take a long time?",
    "slug": "why-does-auto-focus",
    "blocks": [
      {
        "type": "p",
        "runs": [
          {
            "text": "Auto focus may take longer due to:",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "ul",
        "items": [
          [
            {
              "text": "Insufficient lighting",
              "bold": true,
              "italic": false,
              "underline": false,
              "link": null
            }
          ],
          [
            {
              "text": "Your ",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            },
            {
              "text": "finger partially blocking the lens",
              "bold": true,
              "italic": false,
              "underline": false,
              "link": null
            }
          ]
        ]
      },
      {
        "type": "p",
        "runs": []
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "To improve focus speed, you can also:",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "ul",
        "items": [
          [
            {
              "text": "Increase ambient lighting.",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            }
          ],
          [
            {
              "text": "Lower the ",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            },
            {
              "text": "Photo Resolution. ",
              "bold": true,
              "italic": false,
              "underline": false,
              "link": null
            },
            {
              "text": "⚠️ Lower resolutions focus faster, but image clarity may be reduced.",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            }
          ],
          [
            {
              "text": "Switch to ",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            },
            {
              "text": "Manual Focus. ",
              "bold": true,
              "italic": false,
              "underline": false,
              "link": null
            }
          ]
        ]
      },
      {
        "type": "p",
        "runs": []
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "Please refer to the ",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "Camera Settings",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": " section of the manual for detailed instructions.",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      }
    ]
  },
  {
    "id": "fc7afd58-b72d-4e2f-b0a8-a4dee30b2778",
    "categoryId": "d06fb9da-985d-4d6f-afef-8fdf1ae5ef10",
    "sortOrder": 5.0,
    "question": "Can I take multiple photos in one message?",
    "slug": "can-i-take-multiple",
    "blocks": [
      {
        "type": "p",
        "runs": [
          {
            "text": "Yes. Each message supports ",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "up to 10 photos",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": ".",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      }
    ]
  },
  {
    "id": "33865f49-4965-41f6-b2a5-6b3a01c0f777",
    "categoryId": "d06fb9da-985d-4d6f-afef-8fdf1ae5ef10",
    "sortOrder": 6.0,
    "question": "The photo looks blurry to me. Can the AI still recognize it?",
    "slug": "the-photo-looks",
    "blocks": [
      {
        "type": "p",
        "runs": [
          {
            "text": "In most cases, ",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "yes",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": ".",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "Even if a photo appears slightly blurry or difficult for human reading, the AI can often still recognize the content, especially:",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "ul",
        "items": [
          [
            {
              "text": "Printed text",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            }
          ],
          [
            {
              "text": "Structured handwriting",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            }
          ],
          [
            {
              "text": "Clear symbols or equations\n",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            }
          ]
        ]
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "This is particularly effective when you use a Custom Prompt that instructs the AI to perform an ",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "online search or reasoning",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": " based on the captured content.",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": []
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "For best results, follow the recommended shooting guidelines whenever possible.",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      }
    ]
  },
  {
    "id": "5bf71def-5c4a-411b-beaf-20debe22fdd1",
    "categoryId": "d06fb9da-985d-4d6f-afef-8fdf1ae5ef10",
    "sortOrder": 7.0,
    "question": "Why do my photos show lines or artifacts?",
    "slug": "why-do-my-photos",
    "blocks": [
      {
        "type": "img",
        "src": "/media/img/74a8a2_e0b8ee321fd742a1a6a3cff6da56eaeb~mv2.webp"
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "\n",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "Lines or artifacts in photos are usually caused by unstable power during camera use. The camera needs more power when taking photos, so low or unstable voltage may affect image quality.",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "\n",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "Please check the correct power source for your version:",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "ul",
        "items": [
          [
            {
              "text": "WiFi Version / WiFi + 4G Version:",
              "bold": true,
              "italic": false,
              "underline": false,
              "link": null
            },
            {
              "text": " Fully charge the device with ",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            },
            {
              "text": "USB-C ",
              "bold": true,
              "italic": false,
              "underline": false,
              "link": null
            },
            {
              "text": " before testing.",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            },
            {
              "text": "\n",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            }
          ]
        ]
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "\n",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "WiFi Version（Xtar 1620mWh AAA Required）",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "· Built-in Rechargeable & XTAR AAA Available",
            "bold": true,
            "italic": true,
            "underline": false,
            "link": null
          },
          {
            "text": ":",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": " Use ",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "Xtar AAA 1.5V 1620mWh rechargeable lithium batteries and fully charge it.",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "\n",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "Do not use alkaline batteries, NiMH batteries, other lithium batteries, depleted batteries, or  low-capacity batteries. If the issue continues after using the correct power source, please contact us with your order number and a short video or sample photo showing the issue.",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": []
      }
    ]
  },
  {
    "id": "865965a0-612d-4b7e-a2f6-41630b944259",
    "categoryId": "d06fb9da-985d-4d6f-afef-8fdf1ae5ef10",
    "sortOrder": 8.0,
    "question": "Does photo quality affect AI credit usage?",
    "slug": "does-photo-quality",
    "blocks": [
      {
        "type": "p",
        "runs": [
          {
            "text": "AI credit usage depends on the selected AI model and the actual request.",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": " ",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": []
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "Photo resolution and image processing may affect usage depending on the model. For better recognition, we recommend prioritizing clear, well-lit photos rather than lowering resolution solely to save credits.",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      }
    ]
  },
  {
    "id": "0bd27c01-4abe-4748-8082-60fa4427c4ec",
    "categoryId": "077e191d-2f8a-4368-a927-83d47cd9c3c7",
    "sortOrder": 1.0,
    "question": "Why can’t my device find, connect to, or stay connected to WiFi?",
    "slug": "why-can-t-my-device",
    "blocks": [
      {
        "type": "p",
        "runs": [
          {
            "text": "Turn on your WiFi or hotspot before the device scans for WiFi, such as before turning on the device or Setting → Internet → Connect WiFi.",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "\n",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "\n",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "And please verify the following:",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "ul",
        "items": [
          [
            {
              "text": "Your hotspot name (SSID) uses ",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            },
            {
              "text": "English letters and numbers only",
              "bold": true,
              "italic": false,
              "underline": false,
              "link": null
            }
          ],
          [
            {
              "text": "If your are using",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            },
            {
              "text": " Cryptiva Bits",
              "bold": true,
              "italic": false,
              "underline": false,
              "link": null
            },
            {
              "text": ", make sure it is ",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            },
            {
              "text": "2.4 GHz ",
              "bold": true,
              "italic": false,
              "underline": false,
              "link": null
            },
            {
              "text": "WiFi that supports WiFi 5 / 802.11ac or WiFi 4 / 802.11n.  For iPhone users: Enable “Maximize Compatibility” in hotspot settings; if it still fails, turn on AirDrop, then turn on hotspot.",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            }
          ],
          [
            {
              "text": "If your are using",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            },
            {
              "text": " Cryptiva Bits",
              "bold": true,
              "italic": false,
              "underline": false,
              "link": null
            },
            {
              "text": "+, the device can connect to both 2.4GHz and 5GHz.",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            }
          ],
          [
            {
              "text": "Make sure the ",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            },
            {
              "text": "WiFi password is correct.",
              "bold": true,
              "italic": false,
              "underline": false,
              "link": null
            }
          ],
          [
            {
              "text": "Disable ",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            },
            {
              "text": "power-saving mode ",
              "bold": true,
              "italic": false,
              "underline": false,
              "link": null
            },
            {
              "text": "on your phone.",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            }
          ],
          [
            {
              "text": "For Android users: Disable ",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            },
            {
              "text": "IPv6",
              "bold": true,
              "italic": false,
              "underline": false,
              "link": null
            },
            {
              "text": " and set the hotspot timeout to ",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            },
            {
              "text": "Never timeout",
              "bold": true,
              "italic": false,
              "underline": false,
              "link": null
            },
            {
              "text": ".",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            },
            {
              "text": "\n",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            }
          ]
        ]
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "And you can remove the saved WiFi info:",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "ol",
        "items": [
          [
            {
              "text": "Go to ",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            },
            {
              "text": "Setting → Internet → Connect Wi-Fi",
              "bold": true,
              "italic": false,
              "underline": false,
              "link": null
            }
          ],
          [
            {
              "text": "Highlight the saved Wi-Fi network (marked with a small dot)",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            }
          ],
          [
            {
              "text": "Press ",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            },
            {
              "text": "DEL",
              "bold": true,
              "italic": false,
              "underline": false,
              "link": null
            },
            {
              "text": " to remove the saved information",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            },
            {
              "text": "\n",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            }
          ]
        ]
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "👉 ",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "Recommended:",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": " Change any of these settings, turn on your wifi, restart the device, and try again. ",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "If it still fails, please try to use Bluetooth to connect WiFi",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": []
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "Cryptiva Bits: ",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": []
      },
      {
        "type": "img",
        "src": "/media/brand/faq-iphone-hotspot.png"
      },
      {
        "type": "img",
        "src": "/media/brand/faq-android-hotspot.webp"
      },
      {
        "type": "p",
        "runs": []
      }
    ]
  },
  {
    "id": "e27804d8-d960-4c7c-8b52-7b28697bef1a",
    "categoryId": "077e191d-2f8a-4368-a927-83d47cd9c3c7",
    "sortOrder": 2.0,
    "question": "Can I use my phone’s hotspot as Wi-Fi?",
    "slug": "can-i-use-my-phone-s",
    "blocks": [
      {
        "type": "p",
        "runs": [
          {
            "text": "Yes. We ",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "strongly recommend",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": " using your phone’s personal hotspot, as it typically has fewer connected devices and can provide a more stable connection than shared Wi-Fi networks.",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": []
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "Compared to home, school, or public Wi-Fi networks (which often have many connected devices and restrictions), a mobile hotspot usually provides:",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "ul",
        "items": [
          [
            {
              "text": "Better stability",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            }
          ],
          [
            {
              "text": "Faster response",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            }
          ],
          [
            {
              "text": "Fewer compatibility issues",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            }
          ]
        ]
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "If you have trouble connecting to your hotspot, you can also share your phone’s internet connection  via Bluetooth. See our User Manual for setup instructions.",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      }
    ]
  },
  {
    "id": "cc8e7fe3-03af-4e08-a7c2-b28306b357cb",
    "categoryId": "077e191d-2f8a-4368-a927-83d47cd9c3c7",
    "sortOrder": 3.0,
    "question": "Does the device save Wi-Fi information? How many networks can it store?",
    "slug": "does-the-device-save",
    "blocks": [
      {
        "type": "p",
        "runs": [
          {
            "text": "Yes. The device can store up to ",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "10 Wi-Fi networks",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": ".",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": []
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "The system automatically prioritizes connecting to the ",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "last used network",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": ".",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "Saved Wi-Fi networks are indicated by a ",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "small dot",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": " next to the network name in the list.",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": []
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "To clear saved Wi-Fi information:",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "ol",
        "items": [
          [
            {
              "text": "Go to ",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            },
            {
              "text": "Setting → Internet → Connect Wi-Fi",
              "bold": true,
              "italic": false,
              "underline": false,
              "link": null
            }
          ],
          [
            {
              "text": "Highlight the saved Wi-Fi network (marked with a small dot)",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            }
          ],
          [
            {
              "text": "Press ",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            },
            {
              "text": "DEL",
              "bold": true,
              "italic": false,
              "underline": false,
              "link": null
            },
            {
              "text": " to remove the saved information",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            }
          ]
        ]
      }
    ]
  },
  {
    "id": "441b6c81-edd1-4701-9728-fe1463cb4153",
    "categoryId": "077e191d-2f8a-4368-a927-83d47cd9c3c7",
    "sortOrder": 4.0,
    "question": " Can the device connect to hidden Wi-Fi networks?",
    "slug": "can-the-device",
    "blocks": [
      {
        "type": "p",
        "runs": [
          {
            "text": "Yes. If a hidden Wi-Fi network is detected, the device will display it as ",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "“Hidden Wi-Fi”",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": ".",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": []
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "When you select it, the system will prompt you to ",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "manually enter the Wi-Fi name (SSID) and password",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": ".",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      }
    ]
  },
  {
    "id": "e68506f6-8dd1-4835-b072-a080e967f962",
    "categoryId": "077e191d-2f8a-4368-a927-83d47cd9c3c7",
    "sortOrder": 5.0,
    "question": "How to find a MAC address for the device?",
    "slug": "how-to-find-a-mac",
    "blocks": [
      {
        "type": "p",
        "runs": [
          {
            "text": "On the device, use the ",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "Replay key ",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "to navigate: ",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "Setting → Internet → Mac Address",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      }
    ]
  },
  {
    "id": "488f943b-3675-4a07-ac05-2320a318cb42",
    "categoryId": "f89140bc-7dc2-4fe0-a4f5-a5b6f3f564ae",
    "sortOrder": 2.0,
    "question": "What SIM card should I use for WiFi + 4G version ?",
    "slug": "what-sim-card-should",
    "blocks": [
      {
        "type": "p",
        "runs": [
          {
            "text": "Cryptiva Bits WiFi+4G Version ",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "is designed for a ",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "4G IoT SIM card (CAT-1)",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": ". Some consumer phone SIM cards restrict IoT devices, which will cause connection failures even if 4G LTE is supported. ",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "\n",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "\n",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "We recommend using an ",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "IoT SIM card",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": ", such as ",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "Hologram (Global)",
            "bold": true,
            "italic": false,
            "underline": true,
            "link": "https://www.hologram.io/)"
          },
          {
            "text": ", which is designed for LTE CAT-1 / CAT-4 devices with the highest compatibility. You can also search for your own local IoT SIM Card providers.",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "\n",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "\n",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "Based on our testing, some phone SIM cards may also work directly. For example:",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "\n",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "Australia",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": ": amaysim",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "\n",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "Israel: ",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "Partner ",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "Singapore: ",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "SIMBA ",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "Spain: ",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "DIGI ",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "UAE: ",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": " Etisalat (e&)/du ",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "UK:",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": " FlexiFone/O2 ",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "\n",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "US",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": ": EIOT CLUB",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": []
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "You can insert your own SIM card after receiving the device. A step-by-step setup guide is provided in the manual. You can follow the ",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "4G connection guide",
            "bold": false,
            "italic": false,
            "underline": true,
            "link": "/s/f/why-can-t-my-Cryptiva Bits"
          },
          {
            "text": " to ensure a smooth 4G experience on your device.",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      }
    ]
  },
  {
    "id": "a056e567-26b3-4e49-a9bb-8cb582bd2cba",
    "categoryId": "f89140bc-7dc2-4fe0-a4f5-a5b6f3f564ae",
    "sortOrder": 4.0,
    "question": "Why can’t my Cryptiva Bits connect to 4G after inserting a SIM card?",
    "slug": "why-can-t-my-cryptiva-bits",
    "blocks": [
      {
        "type": "p",
        "runs": [
          {
            "text": "If you experience issues connecting to 4G on your Cryptiva Bits device, please follow the steps below to troubleshoot.",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "\n",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "1. Use a Compatible IoT SIM Card",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "The Cryptiva Bits WiFi+4G version is designed to work with ",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "IoT SIM cards",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": ". Please make sure your SIM card:",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "ul",
        "items": [
          [
            {
              "text": "is an IoT SIM card",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            }
          ],
          [
            {
              "text": "supports 4G LTE (not 2G/3G/5G only) & LTE CAT-1",
              "bold": false,
              "italic": false,
              "underline": false,
              "link": null
            }
          ]
        ]
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "Many consumer SIM cards restrict usage in IoT devices, which may prevent device from connecting to the 4G. If your SIM card is not for IoT use, the connection may fail.",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": []
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "2. Activate the SIM Card and Remove PIN Lock",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "Some IoT SIM cards must ",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "be activated first ",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "using a phone before they can be used in IoT devices. Please a",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "ctivate the SIM card",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": " if required by the carrier, and ",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "remove any PIN or PUK lock ",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "from the SIM card through the phone settings.",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": []
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "3. Configure the APN Settings & Data roaming",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "Please set the APN manually. Go to ",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "https://apn.how/",
            "bold": false,
            "italic": false,
            "underline": true,
            "link": "https://apn.how/"
          },
          {
            "text": " and select your country and carrier to find the correct APN.  Please insert the SIM card into a phone,",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": " set the correct APN, enable data roaming",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": ", and confirm that the phone can connect to the network. Then reinsert the SIM card into the Cryptiva Bits and enter APN under ",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "Setting → Internet → 4G Settings → Custom APN",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": ".  Then try connecting to 4G. ",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "\n",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "Recommended SIM Card Option: ",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "Hologram (Global)",
            "bold": false,
            "italic": false,
            "underline": true,
            "link": "https://www.hologram.io/"
          },
          {
            "text": " ",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "• Provides IoT SIM cards",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "• Works in many countries and regions",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "• Designed for LTE CAT-1 / CAT-4 / IoT devices",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "You may use Hologram or ",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "any other local IoT SIM card provider in your region",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": ", as long as the SIM supports ",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "4G LTE (LTE CAT-1) connectivity for IoT devices",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": ".",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "\n",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "\n",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "Based on our testing, some phone SIM cards may also work directly. For example:",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "Australia",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": ": amaysim",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "Israel: ",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "Partner ",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "Singapore: ",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "SIMBA ",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "Spain: ",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "DIGI ",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "UAE: ",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": " Etisalat (e&)/du ",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "UK:",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": " FlexiFone/O2 ",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "US",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": ": EIOT CLUB",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": []
      }
    ]
  },
  {
    "id": "b2624684-b759-4df9-bfdc-283271523adb",
    "categoryId": "f89140bc-7dc2-4fe0-a4f5-a5b6f3f564ae",
    "sortOrder": 5.0,
    "question": "Where can I find the APN and IMEI information on Cryptiva Bits?",
    "slug": "where-can-i-find-the",
    "blocks": [
      {
        "type": "p",
        "runs": [
          {
            "text": "You can view both the ",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "APN",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": " and ",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "IMEI",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": " directly in the ",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "4G Settings ",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "on your Cryptiva Bits calculator. These details are useful when configuring a SIM card or contacting your carrier for activation.",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      },
      {
        "type": "p",
        "runs": []
      },
      {
        "type": "p",
        "runs": [
          {
            "text": "For step-by-step instructions and additional details, please refer to the ",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": "user manual",
            "bold": true,
            "italic": false,
            "underline": false,
            "link": null
          },
          {
            "text": ".",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      }
    ]
  },
  {
    "id": "cb-policy-faq-1",
    "categoryId": "cb-orders-returns-policies",
    "sortOrder": 1.0,
    "question": "Does every order have custom hardware?",
    "slug": "does-every-order-have-custom-hardware",
    "blocks": [
      {
        "type": "p",
        "runs": [
          {
            "text": "We process every order individually. The calculator is a standard scientific model. We prepare the calculator and separate plan selected in your order. Only modifications listed in your order summary are included.",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      }
    ]
  },
  {
    "id": "cb-policy-faq-2",
    "categoryId": "cb-orders-returns-policies",
    "sortOrder": 2.0,
    "question": "Do I need a phone to calculate?",
    "slug": "do-i-need-a-phone-to-calculate",
    "blocks": [
      {
        "type": "p",
        "runs": [
          {
            "text": "No. The calculator works independently. The separate AI service requires a compatible internet-connected device. It cannot scan questions through the calculator.",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      }
    ]
  },
  {
    "id": "cb-policy-faq-3",
    "categoryId": "cb-orders-returns-policies",
    "sortOrder": 3.0,
    "question": "What if my replacement is out of stock?",
    "slug": "what-if-my-replacement-is-out-of-stock",
    "blocks": [
      {
        "type": "p",
        "runs": [
          {
            "text": "You can decline an extended wait. We confirm available remedies, including any refund due, in writing. See clause 11 for the dates, updates and withdrawal process.",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      }
    ]
  },
  {
    "id": "cb-policy-faq-4",
    "categoryId": "cb-orders-returns-policies",
    "sortOrder": 4.0,
    "question": "Must I accept a partial refund?",
    "slug": "must-i-accept-a-partial-refund",
    "blocks": [
      {
        "type": "p",
        "runs": [
          {
            "text": "No. A keep-the-item offer is optional. Refusing it does not prevent a claim for a full refund where applicable.",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      }
    ]
  },
  {
    "id": "cb-policy-faq-5",
    "categoryId": "cb-orders-returns-policies",
    "sortOrder": 5.0,
    "question": "Can I cancel after activating AI?",
    "slug": "can-i-cancel-after-activating-ai",
    "blocks": [
      {
        "type": "p",
        "runs": [
          {
            "text": "Contact us with your order reference. For an accepted voluntary calculator return, you keep any working digital service you claimed at its separately agreed price. Activation does not remove rights for a defective or misdescribed order.",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      }
    ]
  },
  {
    "id": "cb-policy-faq-6",
    "categoryId": "cb-orders-returns-policies",
    "sortOrder": 6.0,
    "question": "When will I receive a cancellation decision?",
    "slug": "when-will-i-receive-a-cancellation-decision",
    "blocks": [
      {
        "type": "p",
        "runs": [
          {
            "text": "Within seven calendar days of your first request, including checks. We initiate approved refunds promptly and within 28 calendar days overall, or sooner if required. Bank posting time is separate.",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      }
    ]
  },
  {
    "id": "cb-policy-faq-7",
    "categoryId": "cb-orders-returns-policies",
    "sortOrder": 7.0,
    "question": "How long does delivery take?",
    "slug": "how-long-does-delivery-take",
    "blocks": [
      {
        "type": "p",
        "runs": [
          {
            "text": "We deliver physical orders in India within 1 to 28 calendar days from order confirmation. This includes order preparation, dispatch and transit. The maximum is 28 calendar days in total.",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      }
    ]
  },
  {
    "id": "cb-policy-faq-8",
    "categoryId": "cb-orders-returns-policies",
    "sortOrder": 8.0,
    "question": "Where do I return the calculator?",
    "slug": "where-do-i-return-the-calculator",
    "blocks": [
      {
        "type": "p",
        "runs": [
          {
            "text": "Contact Cryptiva before sending anything back. We arrange courier pickup for approved returns and provide collection instructions privately. Please do not send parcels to our registered office or the sender address on your package unless we direct you to do so. If pickup is unavailable, we will arrange another return method with you.",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      }
    ]
  },
  {
    "id": "cb-policy-faq-9",
    "categoryId": "cb-orders-returns-policies",
    "sortOrder": 9.0,
    "question": "Does Cryptiva offer a warranty?",
    "slug": "does-cryptiva-offer-a-warranty",
    "blocks": [
      {
        "type": "p",
        "runs": [
          {
            "text": "Cryptiva does not offer a commercial warranty on custom orders. Your legal rights remain unchanged, including the right to seek a remedy for a defective item, a deficient service or an order that differs from what we advertised.",
            "bold": false,
            "italic": false,
            "underline": false,
            "link": null
          }
        ]
      }
    ]
  }
];
