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
    eyebrow: "Cheats and Mods",
    title: "Yet Another Zombie Survivors Mods: Current Modding Status",
    date: "Status checked: August 25, 2026.",
    children: [_jsxs(_components.p, {
      children: ["The modding scene for ", _jsx(_components.em, {
        children: "Yet Another Zombie Survivors"
      }), " is currently very small. The supplied Nexus Mods game page shows ", _jsx(_components.strong, {
        children: "zero publicly available mods"
      }), " at the time of review and invites creators to upload the first one. The game's Steam Community hub contains guides and discussions, but there is no clear evidence in the supplied sources of a supported Steam Workshop catalog for this title."]
    }), _jsx(ArticleImage, {
      src: "/yazs/gameplay-poster-1.avif",
      alt: "Yet Another Zombie Survivors Mods: Current Modding Status official game visual"
    }), _jsx(_components.h2, {
      children: "Are there Nexus Mods available?"
    }), _jsx(_components.p, {
      children: "Not currently on the linked game page. A Nexus page existing does not mean files are available; it can simply be a placeholder community hub. Check the Mods tab and the visible file count rather than relying on search-result wording."
    }), _jsx(_components.h2, {
      children: "Does the game have Steam Workshop support?"
    }), _jsx(_components.p, {
      children: "The linked Steam Community page provides news, screenshots, guides, reviews, and discussions. It should not be interpreted as a Workshop page. If official Workshop support is added later, the game's Steam community navigation and store features should display it directly."
    }), _jsxs(_components.p, {
      children: ["Be careful not to confuse this game with ", _jsx(_components.strong, {
        children: "Yet Another Zombie Defense HD"
      }), ", an older title with a different community and modding history. Search engines often mix the two because their names are similar."]
    }), _jsx(_components.h2, {
      children: "Trainers are not mods"
    }), _jsx(_components.p, {
      children: "Tools such as WeMod trainers or Cheat Engine tables alter game memory while the game is running. They may provide god mode, currency, speed, or other cheats, but they do not add ordinary mod content such as characters, maps, weapons, or interface improvements. Keep cheat tools and content mods in separate categories."
    }), _jsx(_components.h2, {
      children: "Risks of unofficial modifications"
    }), _jsx(_components.p, {
      children: "Until the developer publishes a supported modding workflow, unofficial file replacements may break after updates or damage saves. Use these precautions:"
    }), _jsxs(_components.ul, {
      children: ["\n", _jsx(_components.li, {
        children: "Back up saves and configuration files."
      }), "\n", _jsxs(_components.li, {
        children: ["Confirm that a download is made specifically for ", _jsx(_components.em, {
          children: "Yet Another Zombie Survivors"
        }), "."]
      }), "\n", _jsx(_components.li, {
        children: "Check the supported game version and recent user reports."
      }), "\n", _jsx(_components.li, {
        children: "Scan downloads and never disable security software on a stranger's instruction."
      }), "\n", _jsx(_components.li, {
        children: "Restore original files before reporting a game bug to the developer."
      }), "\n"]
    }), _jsx(_components.h2, {
      children: "Where to check for future mods"
    }), _jsx(_components.p, {
      children: "Monitor the linked Nexus Mods page, the official Steam Community hub, developer announcements, and current community guides. Version 1.0 released on August 20, 2026, so the post-launch modding situation may change quickly. A future mod loader or official Workshop announcement would materially change the answer on this page."
    }), _jsx(_components.h2, {
      children: "Bottom line"
    }), _jsx(_components.p, {
      children: "As of August 25, 2026, there is no established public mod catalog for the game in the supplied sources. Players searching for mods should verify that a file is current, title-specific, and genuinely a content mod rather than a trainer."
    }), _jsx(_components.h2, {
      children: "Collected sources"
    }), _jsxs(_components.p, {
      children: ["This page uses only the supplied research sources. Store, catalog, price, compatibility, and patch-sensitive details can change; where the collected sources do not resolve a point, it is marked ", _jsx(_components.strong, {
        children: "待确认"
      }), "."]
    }), _jsxs(_components.ul, {
      children: ["\n", _jsx(_components.li, {
        children: _jsx(_components.a, {
          href: "https://next.nexusmods.com/games/yetanotherzombiesurvivors",
          children: "Collected source 1"
        })
      }), "\n", _jsx(_components.li, {
        children: _jsx(_components.a, {
          href: "https://steamcommunity.com/app/2163330",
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
