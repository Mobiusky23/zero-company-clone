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
    title: "Yet Another Zombie Survivors on PS5: Price, Demo, and Features",
    date: "Store details checked: August 25, 2026.",
    children: [_jsxs(_components.p, {
      children: [_jsx(_components.em, {
        children: "Yet Another Zombie Survivors"
      }), " is available on PlayStation 5. It launched on ", _jsx(_components.strong, {
        children: "August 20, 2026"
      }), ", and the official US PlayStation Store lists a ", _jsx(_components.strong, {
        children: "$14.99"
      }), " standard price. The product page also offers a free PS5 demo, allowing players to test the top-down survival gameplay before purchasing."]
    }), _jsx(ArticleImage, {
      src: "/yazs/trailer-poster.avif",
      alt: "Yet Another Zombie Survivors on PS5: Price, Demo, and Features official game visual"
    }), _jsx(_components.h2, {
      children: "PS5 features"
    }), _jsx(_components.p, {
      children: "The official store lists:"
    }), _jsxs(_components.ul, {
      children: ["\n", _jsx(_components.li, {
        children: "One offline player"
      }), "\n", _jsx(_components.li, {
        children: "Remote Play support"
      }), "\n", _jsx(_components.li, {
        children: "DualSense vibration functionality"
      }), "\n", _jsx(_components.li, {
        children: "PS5 cloud streaming support through PlayStation Plus Premium where available"
      }), "\n", _jsx(_components.li, {
        children: "Multiple interface/subtitle languages, including English and Chinese options"
      }), "\n"]
    }), _jsx(_components.p, {
      children: "The game does not require online multiplayer. A standard offline run can be played without PlayStation Plus. Premium streaming is an optional delivery method, not a requirement for installed play."
    }), _jsx(_components.h2, {
      children: "PS4 and PS5 versions"
    }), _jsx(_components.p, {
      children: "The PlayStation Store concept page covers both PS4 and PS5 editions and provides demos for both systems. Before purchasing through a third-party retailer, verify which platform and region the offer supports. A low price advertised as a “PS5 key” may actually be an account, a region-restricted code, or a PS4-only product."
    }), _jsx(_components.h2, {
      children: "What is the game?"
    }), _jsxs(_components.p, {
      children: [_jsx(_components.em, {
        children: "Yet Another Zombie Survivors"
      }), " is a single-player auto-attacking survival roguelite. Players choose a leader, rescue up to two more survivors, combine weapons and abilities, and build permanent progression between runs. Version 1.0 includes nine characters, five arenas, Boss Rush, Endurance, Hardcore challenges, Torments, Camp development, missions, and character Rank 5 progression."]
    }), _jsx(_components.h2, {
      children: "Should you buy on PS5?"
    }), _jsx(_components.p, {
      children: "The PS5 edition is a good fit for players who want controller-first couch play, Remote Play, or a free demo before buying. PC remains useful for players who prioritize deeper price tracking or possible future community modification, while Xbox may appeal to users who value Xbox Play Anywhere. Core game content is centered on the same version 1.0 release."
    }), _jsx(_components.p, {
      children: "Try the demo first if performance, text size, or control feel is important. Store refund rules can be restrictive after downloading content, so a free demo is more informative than relying on third-party impressions alone."
    }), _jsx(_components.h2, {
      children: "Price-comparison warning"
    }), _jsx(_components.p, {
      children: "The supplied AllKeyShop page is a comparison service, not the official seller. Its listings can include keys, gifts, or accounts from multiple merchants. Check product type, activation region, fees, seller history, and refund terms. The safest source for an ordinary PlayStation purchase remains the official PlayStation Store."
    }), _jsx(_components.h2, {
      children: "Quick PS5 facts"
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
          children: "US list price at review:"
        }), " $14.99"]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Free demo:"
        }), " Yes"]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Offline single-player:"
        }), " Yes"]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Online multiplayer:"
        }), " Not listed as a feature"]
      }), "\n"]
    }), _jsx(_components.h2, {
      children: "Collected sources"
    }), _jsxs(_components.p, {
      children: ["This page uses only the supplied research sources. Store, catalog, price, compatibility, and patch-sensitive details can change; where the collected sources do not resolve a point, it is marked ", _jsx(_components.strong, {
        children: "待确认"
      }), "."]
    }), _jsxs(_components.ul, {
      children: ["\n", _jsx(_components.li, {
        children: _jsx(_components.a, {
          href: "https://store.playstation.com/en-us/concept/10010467",
          children: "Collected source 1"
        })
      }), "\n", _jsx(_components.li, {
        children: _jsx(_components.a, {
          href: "https://www.allkeyshop.com/blog/buy-yet-another-zombie-survivors-ps5-compare-prices/",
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
