import {jsx as _jsx, jsxs as _jsxs} from "react/jsx-runtime";
import {ArticleShell} from '@/components/article-shell';
import {ArticleImage} from '@/components/article-image';
function _createMdxContent(props) {
  const _components = {
    a: "a",
    em: "em",
    h2: "h2",
    li: "li",
    p: "p",
    strong: "strong",
    ul: "ul",
    ...props.components
  };
  return _jsxs(ArticleShell, {
    locale: "en",
    eyebrow: "Platform and Release",
    title: "Yet Another Zombie Survivors on Xbox: Release, Price, and Features",
    date: "Store details checked: August 25, 2026.",
    children: [_jsxs(_components.p, {
      children: [_jsx(_components.em, {
        children: "Yet Another Zombie Survivors"
      }), " is available on Xbox One and Xbox Series X|S. It launched on ", _jsx(_components.strong, {
        children: "August 20, 2026"
      }), " as part of the full version 1.0 release. The official US Xbox Store lists a standard price of ", _jsx(_components.strong, {
        children: "$14.99"
      }), ", with temporary launch or regional discounts possible."]
    }), _jsx(ArticleImage, {
      src: "/yazs/gameplay-poster-1.avif",
      alt: "Yet Another Zombie Survivors on Xbox: Release, Price, and Features official game visual"
    }), _jsx(_components.h2, {
      children: "Xbox features"
    }), _jsx(_components.p, {
      children: "The official product listing includes:"
    }), _jsxs(_components.ul, {
      children: ["\n", _jsx(_components.li, {
        children: "Xbox One and Xbox Series X|S support"
      }), "\n", _jsx(_components.li, {
        children: "Optimized for Xbox Series X|S"
      }), "\n", _jsx(_components.li, {
        children: "Smart Delivery"
      }), "\n", _jsx(_components.li, {
        children: "Xbox Play Anywhere"
      }), "\n", _jsx(_components.li, {
        children: "4K Ultra HD"
      }), "\n", _jsx(_components.li, {
        children: "60 fps or higher"
      }), "\n", _jsx(_components.li, {
        children: "Single-player play"
      }), "\n", _jsx(_components.li, {
        children: "Xbox cloud saves"
      }), "\n", _jsx(_components.li, {
        children: "Xbox achievements"
      }), "\n"]
    }), _jsx(_components.p, {
      children: "Smart Delivery provides the appropriate supported console version. Xbox Play Anywhere allows a qualifying digital purchase to be used on Xbox and Windows PC with supported progress tied to the same Microsoft account. Check the live store terms for account and regional details."
    }), _jsx(_components.h2, {
      children: "Is it on Xbox Game Pass?"
    }), _jsx(_components.p, {
      children: "The official store page currently shows a purchase price and does not show the game as included with Xbox Game Pass. Xbox Play Anywhere is not the same as Game Pass membership. Catalogs change, so verify the purchase panel before buying."
    }), _jsx(_components.h2, {
      children: "What is included in version 1.0?"
    }), _jsx(_components.p, {
      children: "The full game includes nine survivors, five main arenas, three-character squads, Camp progression, missions, Rank 5 upgrades, Boss Rush, Hardcore and Endurance challenges, Torments, expanded story content, and other post-Early Access improvements. Ranger and Bio Lab were headline additions to the 1.0 launch."
    }), _jsx(_components.h2, {
      children: "Xbox One versus Series X|S"
    }), _jsx(_components.p, {
      children: "Both console generations are listed. Series X|S users receive the optimized version, while Xbox One support allows players on older hardware to access the same core game. Exact resolution and performance can vary by console model and gameplay intensity even when the store lists 4K and 60 fps-or-higher capabilities."
    }), _jsx(_components.h2, {
      children: "Price and buying advice"
    }), _jsx(_components.p, {
      children: "The checked US list price is $14.99. Regional currency, tax, and promotions may change the final total. Buying digitally through Xbox is the clearest route for Smart Delivery and Play Anywhere eligibility. Third-party offers should be checked for region, product type, and whether they provide a code or an account."
    }), _jsx(_components.h2, {
      children: "Quick Xbox facts"
    }), _jsxs(_components.ul, {
      children: ["\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Available now:"
        }), " Yes"]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Release date:"
        }), " August 20, 2026"]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Xbox One:"
        }), " Supported"]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Xbox Series X|S:"
        }), " Supported and optimized"]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Xbox Play Anywhere:"
        }), " Listed"]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Game Pass:"
        }), " Not currently shown as included"]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Multiplayer:"
        }), " The store identifies it as single-player"]
      }), "\n"]
    }), _jsx(_components.p, {
      children: "The supplied GamesPress announcement helps confirm the major 1.0 launch scope, while the official Xbox Store should be treated as the live source for price, availability, and platform capabilities."
    }), _jsx(_components.h2, {
      children: "Collected sources"
    }), _jsxs(_components.p, {
      children: ["This page uses only the supplied research sources. Store, catalog, price, compatibility, and patch-sensitive details can change; where the collected sources do not resolve a point, it is marked ", _jsx(_components.strong, {
        children: "待确认"
      }), "."]
    }), _jsxs(_components.ul, {
      children: ["\n", _jsx(_components.li, {
        children: _jsx(_components.a, {
          href: "https://www.xbox.com/en-US/games/store/yet-another-zombie-survivors/9nck0fxql38f",
          children: "Collected source 1"
        })
      }), "\n", _jsx(_components.li, {
        children: _jsx(_components.a, {
          href: "https://www.gamespress.com/Yet-Another-Zombie-Survivors-Massive-10-Launch-Brings-Four-Major-Updat",
          children: "Collected source 2"
        })
      }), "\n"]
    })]
  });
}
export default function MDXContent(props = {}) {
  const {wrapper: MDXLayout} = props.components || ({});
  return MDXLayout ? _jsx(MDXLayout, {
    ...props,
    children: _jsx(_createMdxContent, {
      ...props
    })
  }) : _createMdxContent(props);
}
