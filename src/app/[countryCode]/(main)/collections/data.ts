import { StaticImageData } from "next/image"

import Cotton from "../../../../../public/images/Badges/cotton.png"
import Bump from "../../../../../public/images/Badges/bump.png"
import Feeding from "../../../../../public/images/Badges/feeding.png"
import Party from "../../../../../public/images/Badges/party.png"
import Silk from "../../../../../public/images/Badges/silk.png"

export const badgeSet: Record<
  | "feeding-friendly"
  | "partywear"
  | "bump-friendly"
  | "organza-silk"
  | "100cotton",
  StaticImageData
> = {
  "feeding-friendly": Feeding,
  partywear: Party,
  "bump-friendly": Bump,
  "100cotton": Cotton,
  "organza-silk": Silk,
}

export const collections = {
  cocktail: {
    handle: "cocktail-affair-collection",

    outfits: [
      {
        name: "cool-matcha-cocktail-affair",
        description:
          "A matcha-colored cocktail dress designed for a new mom who needs a breastfeeding-friendly option bringing together elegance, practicality, and that beautiful pastel tone. The design would prioritize both form and function, offering flattering cut, stylish details, and practical solution.",
        tags: [
          "feeding-friendly",
          "bump-friendly",
          "partywear",
          "organza-silk",
        ],
        totalimages: 7,
        headerColor: "#a7b971",
      },
      {
        name: "apricot-crush-cocktail-affair",
        description:
          "A coral-colored cocktail dress designed to be feeding-friendly for a new mom that is both stylish and practical. This outfit is perfect for moms who want to feel elegant and chic at cocktail events without sacrificing their ability to breastfeed or pump comfortably and discreetly. The design would prioritize both form and function, offering flattering cut, stylish details, and practical solutions.",
        tags: [
          "feeding-friendly",
          "bump-friendly",
          "partywear",
          "organza-silk",
        ],
        totalimages: 6,
        headerColor: "#f6a192",
      },
    ],
  },

  sunshine: {
    handle: "sunshine-state-of-mind-collection",
    outfits: [
      {
        name: "whispers-of-the-ocean-ensemble",
        description:
          "Blue elegant striped dress that is perfect for a vacation and is feeding-friendly, combines both style and functionality, offering a look that’s light, sophisticated, and practical for a new mom. It’s timeless stripes, flowy silhouette, and functional nursing features make it a perfect go-to for warm, sunny days or chic resort evenings.",
        tags: ["feeding-friendly", "bump-friendly", "100cotton"],
        headerColor: "#616EBD",
        totalimages: 8,
      },
      {
        name: "summer-dreams-outfit",
        description:
          "This pink and orange multi-colored striped dress with cute embroidery of baby feet and hearts is a playful yet stylish choice, perfect for making memories during a vacation or for capturing a beautiful moment in a photoshoot. It’s light, airy design and thoughtful details make it both functional and fashionable.",
        tags: ["feeding-friendly", "bump-friendly", "100cotton"],
        totalimages: 6,
        headerColor: "#FF7B31",
      },
      {
        name: "aqua-allure-attire",
        description:
          "This ombre blue striped dress with beautiful appliqué embroidery is designed to be stylish and functional, making it ideal for new moms who want to feel confident and fashionable while also ensuring ease of breastfeeding. The elegant details, combined with the playful ombre effect, make it perfect for various occasions, from casual outings to special events.",
        tags: ["feeding-friendly", "bump-friendly", "100cotton"],
        headerColor: "#414594",
        totalimages: 8,
      },
      {
        name: "mamas-garden-of-joy-ensemble",
        description:
          "This multi-color striped outfit with minimal appliqué embroidery is designed to be stylish, functional, and feeding-friendly, making it perfect for new moms who want to look chic and feel comfortable. The combination of vibrant colors, playful patterns, and thoughtful details makes it a great choice for a variety of occasions, from casual outings to special events.",
        tags: ["feeding-friendly", "bump-friendly", "100cotton"],
        headerColor: "#FF7B31",
        totalimages: 7,
      },
    ],
  },

  pea: {
    handle: "a-pea-in-the-pod-collection",
    outfits: [
      {
        name: "the-sky-is-blue-outfit",
        description:
          "This blue dress with hot air balloon embroidery, a high-low hemline with ruffles, and feeding-friendly zippers is a playful yet elegant piece perfect for pre and post pregnancy wear. The flowing design, cute embroidery, and practical features make it both fashionable and functional, ideal for a variety of occasions.",
        tags: ["feeding-friendly", "bump-friendly", "100cotton"],
        headerColor: "#4c8389",
        totalimages: 9,
      },
      {
        name: "the-blue-mama-and-baby-swan-outfit",
        description:
          "This blue versatile top with Mama and baby swan embroidery and feeding friendly features is designed to be both charming and functional. It’s ability to be worn as a dress or paired with pants makes it a staple piece for any wardrobe, especially for new moms looking for comfort and style while celebrating the joy of motherhood.",
        tags: ["feeding-friendly", "bump-friendly", "100cotton"],
        headerColor: "#198e90",
        totalimages: 7,
      },
      {
        name: "the-lilac-love-nest-outfit",
        description:
          "This lavender top with the embroidery ‘Love Grows Here’ beautifully encapsulates the joy and love that comes with pregnancy. Its comfortable design, thoughtful details, and uplifting message make it an excellent choice for maternity wear, allowing expecting mothers to express their style while feeling comfortable and chic.",
        tags: ["bump-friendly", "100cotton"],
        headerColor: "#9c5a98",
        totalimages: 5,
      },
      {
        name: "snail-trail-magic-ensemble",
        description:
          "This brown long layered dress with cute snail embroidery is designed to be both playful and practical. Its earthy tones, layered structure, adjustable waist and feeding-friendly features make it an excellent choice for pre and post pregnancy wear. The snail motif adds a whimsical touch to this versatile dress, perfect for relaxed outings or cozy days at home.",
        tags: ["feeding-friendly", "bump-friendly", "100cotton"],
        headerColor: "#c8858a",
        totalimages: 5,
      },
      {
        name: "the-yellow-blossom",
        description:
          "This yellow top with rainbow and 'mama' embroidery, ruffle sleeve detailing, and gathers for baby bump space is an ideal piece for maternity wear. It’s cheerful, playful, and functional, with the bright color and thoughtful design ensuring both style and comfort for expecting mothers.",
        tags: ["bump-friendly", "100cotton"],
        headerColor: "#f3be3a",
        totalimages: 7,
      },
      {
        name: "mommys-little-peach-attire",

        description:
          "This peach-colored tiered dress with mama and baby elephant embroidery, feeding-friendly zippers, and an adjustable waist is both stylish and functional, making it an ideal choice for pre and post pregnancy wear. The soft tiers, delicate embroidery, and thoughtful details make it perfect for various occasions, whether it’s a baby shower, vacation, or just a day out with the baby.",
        tags: ["feeding-friendly", "bump-friendly", "100cotton"],
        headerColor: "#cb564f",

        totalimages: 9,
      },
    ],
  },
  mamasHeritage: {
    handle: "mamas-heritage-collection",
    outfits: [
      {
        name: "sprig-of-spring-outfit",
        description:
          "This Green Chanderi silk dress with traditional embroidery, feeding-friendly features, and an adjustable waist is a perfect blend of elegance and practicality for festive occasions. The luxurious fabric, intricate detailing, and thoughtful design ensure that to-be moms can celebrate in style while feeling comfortable and confident.",
        headerColor: "#ABAA00",
        tags: ["feeding-friendly", "bump-friendly", "partywear"],
        totalimages: 5,
      },
      {
        name: "marigold-melody-attire",
        description:
          "This Yellow Chanderi silk dress with traditional embroidery, feeding-friendly features, and an adjustable waist is a perfect blend of elegance and practicality for festive occasions. The luxurious fabric, intricate detailing, and thoughtful design ensure that to-be moms can celebrate in style while feeling comfortable and confident.",
        tags: ["feeding-friendly", "bump-friendly", "partywear"],
        totalimages: 5,
        headerColor: "#df9600",
      },
      {
        name: "red-heritage-harmony",
        description:
          "This Red Chanderi silk dress with traditional embroidery, feeding-friendly features, and an adjustable waist is a perfect blend of elegance and practicality for festive occasions. The luxurious fabric, intricate detailing, and thoughtful design ensure that to-be moms can celebrate in style while feeling comfortable and confident.",
        tags: ["feeding-friendly", "bump-friendly"],
        totalimages: 5,
        headerColor: "#ee0120",
      },
      {
        name: "mamas-ivory-elegance-attire",
        description:
          "This Off-White Chanderi silk dress with traditional embroidery, feeding-friendly features, and an adjustable waist is a perfect blend of elegance and practicality for festive occasions. The luxurious fabric, intricate detailing, and thoughtful design ensure that to-be moms can celebrate in style while feeling comfortable and confident.",
        tags: ["feeding-friendly", "bump-friendly", "partywear"],
        totalimages: 5,
        headerColor: "#8f887b",
      },
      {
        name: "mamas-lucky-clover-outfit",
        description:
          "This Green Chanderi silk dress with traditional embroidery, feeding-friendly features, and an adjustable waist is a perfect blend of elegance and practicality for festive occasions. The luxurious fabric, intricate detailing, and thoughtful design ensure that to-be moms can celebrate in style while feeling comfortable and confident.",
        tags: ["feeding-friendly", "bump-friendly", "partywear"],
        totalimages: 5,
        headerColor: "#c2c040",
      },
      {
        name: "the-heartbeat-of-heritage-outfit",
        description:
          "This Red Chanderi silk dress with traditional embroidery, feeding-friendly features, and an adjustable waist is a perfect blend of elegance and practicality for festive occasions. The luxurious fabric, intricate detailing, and thoughtful design ensure that to-be moms can celebrate in style while feeling comfortable and confident.",
        tags: [
          "feeding-friendly",
          "bump-friendly",
          "partywear",
          "organza-silk",
        ],
        totalimages: 5,
        headerColor: "#ff0023",
      },
    ],
  },
}
