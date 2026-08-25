import {jsx as _jsx, jsxs as _jsxs} from "react/jsx-runtime";
import {ArticleShell} from '@/components/article-shell';
import {ArticleImage} from '@/components/article-image';
function _createMdxContent(props) {
  const _components = {
    a: "a",
    em: "em",
    h2: "h2",
    li: "li",
    ol: "ol",
    p: "p",
    strong: "strong",
    ul: "ul",
    ...props.components
  };
  return _jsxs(ArticleShell, {
    locale: "en",
    eyebrow: "Guide",
    title: "Yet Another Zombie Survivors Potato Guide",
    date: "Last reviewed: August 25, 2026.",
    children: [_jsxs(_components.p, {
      children: ["The Potato is a special item connected to the ", _jsx(_components.strong, {
        children: "Curly Little Potato"
      }), " achievement in ", _jsx(_components.em, {
        children: "Yet Another Zombie Survivors"
      }), ". It is not a normal damage upgrade and does not provide a meaningful combat bonus. Its purpose is to trigger a hidden encounter on Vile Wasteland."]
    }), _jsx(ArticleImage, {
      src: "/yazs/gameplay-poster-1.avif",
      alt: "Yet Another Zombie Survivors Potato Guide official game visual"
    }), _jsx(_components.h2, {
      children: "How to unlock the Potato item"
    }), _jsxs(_components.p, {
      children: ["Community achievement guides indicate that Potato becomes available after completing the prerequisite achievement or progression condition ", _jsx(_components.strong, {
        children: "Power Overwhelming"
      }), ". Once it appears in the item pool, it can be selected from a chest during a run."]
    }), _jsx(_components.p, {
      children: "Because item offers are random, rerolls and banishes can make the process easier. Use banishes to reduce unwanted choices and save rerolls until a chest offers items from the relevant pool."
    }), _jsx(_components.h2, {
      children: "How to get Curly Little Potato"
    }), _jsxs(_components.ol, {
      children: ["\n", _jsxs(_components.li, {
        children: ["Start a run on ", _jsx(_components.strong, {
          children: "Vile Wasteland"
        }), "."]
      }), "\n", _jsx(_components.li, {
        children: "Obtain the Potato item from a chest."
      }), "\n", _jsxs(_components.li, {
        children: ["Travel toward the ", _jsx(_components.strong, {
          children: "eastern edge"
        }), " of the map."]
      }), "\n", _jsx(_components.li, {
        children: "Look for the special window or hidden encounter area."
      }), "\n", _jsx(_components.li, {
        children: "With Potato in the inventory, approach the location and wait for the collected rabbit encounter to appear."
      }), "\n", _jsx(_components.li, {
        children: "When the heart interaction finishes, the achievement should unlock."
      }), "\n"]
    }), _jsx(_components.p, {
      children: "Endurance mode can provide more time to find the item and reach the correct part of the map. A durable team such as Tank + SWAT + Medic is helpful because the achievement route may require moving away from the safest farming area."
    }), _jsx(_components.h2, {
      children: "Do you need one Potato or three?"
    }), _jsxs(_components.p, {
      children: ["The supplied sources disagree about whether the encounter requires one Potato or three. The exact item count is ", _jsx(_components.strong, {
        children: "待确认"
      }), " for the current version."]
    }), _jsx(_components.p, {
      children: "Verify the prerequisite, Vile Wasteland map, inventory icon, and current patch before retrying the encounter. Do not assume a disputed item count is confirmed."
    }), _jsx(_components.h2, {
      children: "Relevant videos"
    }), _jsx(_components.p, {
      children: "These community videos are directly related to the Potato achievement route:"
    }), _jsxs(_components.ul, {
      children: ["\n", _jsx(_components.li, {
        children: "https://www.youtube.com/watch?v=KWbO094N9DM"
      }), "\n", _jsx(_components.li, {
        children: "https://www.youtube.com/watch?v=aMAWN0lbcvE"
      }), "\n"]
    }), _jsxs(_components.p, {
      children: [_jsx(_components.strong, {
        children: "Relevance:"
      }), " High. Both are useful visual references for locating the encounter, but the in-game interface or requirements may differ if the videos were recorded on an older patch."]
    }), _jsx(_components.h2, {
      children: "Troubleshooting"
    }), _jsx(_components.p, {
      children: "If Curly Little Potato does not unlock, finish the prerequisite progression, restart the game after the unlock, acquire Potato during the same Vile Wasteland run, and explore the full eastern boundary. Do not expect the item itself to improve damage or survivability—it is an achievement key, not a normal build component."
    }), _jsx(_components.h2, {
      children: "Collected sources"
    }), _jsxs(_components.p, {
      children: ["This page uses only the supplied research sources. Store, catalog, price, compatibility, and patch-sensitive details can change; where the collected sources do not resolve a point, it is marked ", _jsx(_components.strong, {
        children: "待确认"
      }), "."]
    }), _jsxs(_components.ul, {
      children: ["\n", _jsx(_components.li, {
        children: _jsx(_components.a, {
          href: "https://yetanotherzombie.wiki.gg/wiki/Potato",
          children: "Collected source 1"
        })
      }), "\n", _jsx(_components.li, {
        children: _jsx(_components.a, {
          href: "https://grindnstrat.com/yet-another-zombie-survivors-potato-guide/",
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
