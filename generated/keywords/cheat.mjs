import {jsx as _jsx, jsxs as _jsxs} from "react/jsx-runtime";
import {ArticleShell} from '@/components/article-shell';
import {ArticleImage} from '@/components/article-image';
function _createMdxContent(props) {
  const _components = {
    a: "a",
    br: "br",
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
    title: "Yet Another Zombie Survivors Cheats: Trainers, Options, and Safety",
    date: "Last reviewed: August 25, 2026.",
    children: [_jsxs(_components.p, {
      children: [_jsx(_components.em, {
        children: "Yet Another Zombie Survivors"
      }), " does not provide a normal in-game cheat menu. Searches for cheats usually lead to third-party Windows trainers or Cheat Engine tables. These tools modify a running game and can stop working after an update. Back up important save data, use them only in single-player play, and understand the security and stability risks before downloading anything."]
    }), _jsx(ArticleImage, {
      src: "/yazs/survivor-skill-tree.jpg",
      alt: "Yet Another Zombie Survivors Cheats: Trainers, Options, and Safety official game visual"
    }), _jsx(_components.h2, {
      children: "WeMod cheat options"
    }), _jsx(_components.p, {
      children: "The supplied WeMod page lists eight options for its Windows trainer:"
    }), _jsxs(_components.ul, {
      children: ["\n", _jsx(_components.li, {
        children: "God Mode"
      }), "\n", _jsx(_components.li, {
        children: "Cooldown multiplier"
      }), "\n", _jsx(_components.li, {
        children: "Set money"
      }), "\n", _jsx(_components.li, {
        children: "Set experience"
      }), "\n", _jsx(_components.li, {
        children: "Unlimited training points"
      }), "\n", _jsx(_components.li, {
        children: "No reload"
      }), "\n", _jsx(_components.li, {
        children: "Instant kill"
      }), "\n", _jsx(_components.li, {
        children: "Game speed adjustment"
      }), "\n"]
    }), _jsx(_components.p, {
      children: "Availability may depend on the current trainer and game build. If an option no longer responds, first compare the trainer's supported version with the installed game version. A new patch can change memory addresses and break otherwise legitimate trainer functions."
    }), _jsx(_components.h2, {
      children: "Cheat table options"
    }), _jsxs(_components.p, {
      children: ["The Open Cheat Tables source describes a trainer/table made for Steam version ", _jsx(_components.strong, {
        children: "0.9.2a"
      }), " on April 22, 2026. Its listed functions include health, ammo, training points, invulnerability, player level, game time, movement speed, rapid fire, no spread, damage, range, bullet speed, gold magnet range, wave time, maximum squad size, character unlocks, and medical drone settings."]
    }), _jsx(_components.p, {
      children: "That version predates the August 2026 version 1.0 release. Treat compatibility as unconfirmed unless the author publishes a current update. Old tables may do nothing, crash the game, or write an unintended value."
    }), _jsx(_components.h2, {
      children: "Important safety guidance"
    }), _jsxs(_components.p, {
      children: ["Third-party cheat downloads carry more risk than ordinary game mods. Use a reputable source, scan downloaded files, read recent user reports, and keep backups. Do ", _jsx(_components.strong, {
        children: "not"
      }), " disable antivirus protection merely because a download page tells you to do so. A trainer may trigger a false positive because it alters process memory, but that behavior also makes it difficult to distinguish a safe tool from malware."]
    }), _jsx(_components.p, {
      children: "Avoid using modified files in any competitive, shared, or online environment. Cheats can also invalidate the intended achievement progression and may corrupt statistics or unlock data. If the goal is simply to make the game easier, first check the game's difficulty options and permanent Camp upgrades."
    }), _jsx(_components.h2, {
      children: "Relevant video"
    }), _jsxs(_components.p, {
      children: ["The cheat-table page embeds this YouTube video:", _jsx(_components.br, {}), "\n", "https://www.youtube.com/watch?v=Yb87sWEpo_c"]
    }), _jsxs(_components.p, {
      children: [_jsx(_components.strong, {
        children: "Relevance:"
      }), " High for the specific trainer/table shown on that page, but its instructions may refer to an older game version. Confirm the upload date and supported build before following it."]
    }), _jsx(_components.h2, {
      children: "Bottom line"
    }), _jsx(_components.p, {
      children: "WeMod is the simpler option for users who accept a managed trainer, while Cheat Engine tables offer more granular controls but demand more technical care. Neither method is official, and neither should be assumed compatible with version 1.0 without a current confirmation."
    }), _jsx(_components.h2, {
      children: "Collected sources"
    }), _jsxs(_components.p, {
      children: ["This page uses only the supplied research sources. Store, catalog, price, compatibility, and patch-sensitive details can change; where the collected sources do not resolve a point, it is marked ", _jsx(_components.strong, {
        children: "待确认"
      }), "."]
    }), _jsxs(_components.ul, {
      children: ["\n", _jsx(_components.li, {
        children: _jsx(_components.a, {
          href: "https://www.wemod.com/cheats/yet-another-zombie-survivors-trainers",
          children: "Collected source 1"
        })
      }), "\n", _jsx(_components.li, {
        children: _jsx(_components.a, {
          href: "https://opencheattables.com/viewtopic.php?t=1876",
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
