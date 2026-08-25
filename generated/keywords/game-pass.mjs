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
    title: "Is Yet Another Zombie Survivors on Xbox Game Pass?",
    date: "Status checked: August 25, 2026.",
    children: [_jsxs(_components.p, {
      children: [_jsx(_components.strong, {
        children: "The checked Xbox listing did not show Game Pass inclusion as of August 25, 2026. Current catalog status should be rechecked; any later inclusion is 待确认."
      }), " The official Xbox store presents it as a normal paid purchase rather than showing an “Included with Game Pass” offer. Subscription catalogs can change, so players should still check the live store listing before buying."]
    }), _jsx(ArticleImage, {
      src: "/yazs/gameplay-poster-3.avif",
      alt: "Is Yet Another Zombie Survivors on Xbox Game Pass? official game visual"
    }), _jsx(_components.h2, {
      children: "Xbox price and release information"
    }), _jsxs(_components.p, {
      children: ["The Xbox version launched on ", _jsx(_components.strong, {
        children: "August 20, 2026"
      }), ". At the time of review, the US list price was ", _jsx(_components.strong, {
        children: "$14.99"
      }), ", with a temporary launch discount shown in some regions. Prices, taxes, promotions, and availability vary by country and account."]
    }), _jsx(_components.p, {
      children: "The store lists support for:"
    }), _jsxs(_components.ul, {
      children: ["\n", _jsx(_components.li, {
        children: "Xbox One"
      }), "\n", _jsx(_components.li, {
        children: "Xbox Series X|S"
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
        children: "Xbox cloud saves and achievements"
      }), "\n"]
    }), _jsx(_components.p, {
      children: "Xbox Play Anywhere generally means a qualifying digital purchase can be played on Xbox console and Windows PC with supported progress tied to the same Microsoft account. It does not mean that the game is automatically part of Game Pass."
    }), _jsx(_components.h2, {
      children: "Why some pages create confusion"
    }), _jsx(_components.p, {
      children: "Search results may place a game's store page near Game Pass marketing or filtered catalog pages. That placement is not proof of subscription inclusion. The reliable indicator is the purchase panel on the official product listing: a Game Pass title normally carries a clear subscription badge or install-with-membership option. This listing currently shows a purchase price."
    }), _jsxs(_components.p, {
      children: ["Third-party pages can also retain old rumors or mix up Xbox availability with Game Pass availability. ", _jsx(_components.em, {
        children: "Yet Another Zombie Survivors"
      }), " is available on Xbox, but those are two separate facts."]
    }), _jsx(_components.h2, {
      children: "Should you wait for Game Pass?"
    }), _jsxs(_components.p, {
      children: ["A future Game Pass date is ", _jsx(_components.strong, {
        children: "待确认"
      }), " because the supplied sources contain no announcement. Waiting is reasonable if you only play subscription titles, but it comes with no guarantee. Players who want the game now can purchase it through the Xbox store; those who prefer a subscription can add it to a wish list and recheck the official listing or Game Pass announcements later."]
    }), _jsx(_components.h2, {
      children: "Quick answer"
    }), _jsxs(_components.ul, {
      children: ["\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Available on Xbox:"
        }), " Yes"]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Xbox release date:"
        }), " August 20, 2026"]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Currently included with Game Pass:"
        }), " No evidence of inclusion as of August 25, 2026"]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Xbox Play Anywhere:"
        }), " Listed on the official store"]
      }), "\n"]
    }), _jsx(_components.p, {
      children: "Always treat the official Xbox purchase panel as the final source for the current price and membership status."
    }), _jsx(_components.h2, {
      children: "Collected sources"
    }), _jsxs(_components.p, {
      children: ["This page uses only the supplied research sources. Store, catalog, price, compatibility, and patch-sensitive details can change; where the collected sources do not resolve a point, it is marked ", _jsx(_components.strong, {
        children: "待确认"
      }), "."]
    }), _jsxs(_components.ul, {
      children: ["\n", _jsx(_components.li, {
        children: _jsx(_components.a, {
          href: "https://www.xbox.com/en-SG/games/store/yet-another-zombie-survivors/9nck0fxql38f",
          children: "Collected source 1"
        })
      }), "\n", _jsx(_components.li, {
        children: _jsx(_components.a, {
          href: "https://www.yetanotherzombiesurvivorswiki.wiki/guide/Yet-Another-Zombie-Survivors-game-pass",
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
