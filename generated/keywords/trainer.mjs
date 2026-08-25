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
    ol: "ol",
    p: "p",
    strong: "strong",
    ul: "ul",
    ...props.components
  };
  return _jsxs(ArticleShell, {
    locale: "en",
    eyebrow: "Cheats and Mods",
    title: "Yet Another Zombie Survivors Trainer Guide",
    date: "Last reviewed: August 25, 2026.",
    children: [_jsxs(_components.p, {
      children: ["A trainer for ", _jsx(_components.em, {
        children: "Yet Another Zombie Survivors"
      }), " is a third-party program that changes values while the Windows game is running. Trainers can provide invulnerability, currency, faster attacks, or progression shortcuts, but they are unofficial and may break after any patch. Use them only if you accept the security, save-data, and stability risks."]
    }), _jsx(ArticleImage, {
      src: "/yazs/survivor-skill-tree.jpg",
      alt: "Yet Another Zombie Survivors Trainer Guide official game visual"
    }), _jsx(_components.h2, {
      children: "WeMod trainer"
    }), _jsx(_components.p, {
      children: "The linked WeMod page lists eight controls:"
    }), _jsxs(_components.ol, {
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
        children: "Game speed"
      }), "\n"]
    }), _jsx(_components.p, {
      children: "WeMod provides a managed interface and is the simpler of the two supplied approaches. Feature availability can depend on app membership, trainer updates, and the installed game version."
    }), _jsx(_components.h2, {
      children: "Open Cheat Tables trainer"
    }), _jsxs(_components.p, {
      children: ["The second source lists a table/trainer for Steam ", _jsx(_components.strong, {
        children: "version 0.9.2a"
      }), ", dated April 22, 2026. Its 17 described options include health, ammo, training points, invulnerability, player level, game time, player speed, rapid fire, no spread, damage, range, bullet speed, gold magnet range, wave time, maximum characters, unlocked characters, and medical drone settings."]
    }), _jsx(_components.p, {
      children: "Because the game reached version 1.0 on August 20, 2026, that table is older than the current release. Do not assume it remains compatible. A memory table built for an old executable can fail silently or change the wrong data."
    }), _jsx(_components.h2, {
      children: "Safer-use checklist"
    }), _jsxs(_components.ul, {
      children: ["\n", _jsx(_components.li, {
        children: "Back up the save before running a trainer."
      }), "\n", _jsx(_components.li, {
        children: "Download only from a source you trust and scan every file."
      }), "\n", _jsx(_components.li, {
        children: "Confirm the exact supported game version."
      }), "\n", _jsx(_components.li, {
        children: "Use trainer features only in single-player play."
      }), "\n", _jsx(_components.li, {
        children: "Close the trainer and restore an unmodified save before troubleshooting game bugs."
      }), "\n", _jsx(_components.li, {
        children: "Never disable antivirus protection merely because a download page requests it."
      }), "\n"]
    }), _jsx(_components.p, {
      children: "Process-modifying tools often trigger security warnings, sometimes because of their legitimate injection behavior. That does not prove a file is malicious, but it also does not prove it is safe. If a tool demands exclusions or administrator access without a clear reason, the safest option is not to run it."
    }), _jsx(_components.h2, {
      children: "Relevant video"
    }), _jsxs(_components.p, {
      children: ["The Open Cheat Tables page embeds:", _jsx(_components.br, {}), "\n", "https://www.youtube.com/watch?v=Yb87sWEpo_c"]
    }), _jsxs(_components.p, {
      children: [_jsx(_components.strong, {
        children: "Relevance:"
      }), " High for the trainer described by that page. ", _jsx(_components.strong, {
        children: "Currency:"
      }), " 待确认, because the page targets a pre-1.0 build. Check the video description and comments for a current compatibility update."]
    }), _jsx(_components.h2, {
      children: "Trainer versus mod"
    }), _jsx(_components.p, {
      children: "A trainer changes runtime values; a mod normally changes or adds game content. God mode and instant kill are trainer functions, not new maps or characters. This distinction matters because the game's public content-mod scene is currently limited."
    }), _jsx(_components.h2, {
      children: "Bottom line"
    }), _jsx(_components.p, {
      children: "WeMod is easier to operate, while the table offers more granular controls but was documented for an older game build. Neither is official. For a low-risk way to reduce difficulty, use in-game progression and difficulty settings instead."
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
