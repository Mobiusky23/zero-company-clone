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
    title: "How to Unlock the Last Map in Yet Another Zombie Survivors",
    date: "Last reviewed: August 25, 2026.",
    children: [_jsxs(_components.p, {
      children: ["The last map in ", _jsx(_components.em, {
        children: "Yet Another Zombie Survivors"
      }), " version 1.0 is ", _jsx(_components.strong, {
        children: "Bio Lab"
      }), ". To unlock it, complete ", _jsx(_components.strong, {
        children: "Dead Terminal on Default mode"
      }), ". You do not need to finish every achievement, clear all Hardcore maps, or complete an Endurance run first."]
    }), _jsx(ArticleImage, {
      src: "/yazs/gameplay-poster-2.avif",
      alt: "How to Unlock the Last Map in Yet Another Zombie Survivors official game visual"
    }), _jsx(_components.h2, {
      children: "Map unlock order"
    }), _jsx(_components.p, {
      children: "The five arenas in the current progression are:"
    }), _jsxs(_components.ol, {
      children: ["\n", _jsx(_components.li, {
        children: "Isolated City"
      }), "\n", _jsx(_components.li, {
        children: "Vile Wasteland"
      }), "\n", _jsx(_components.li, {
        children: "Green Hell"
      }), "\n", _jsx(_components.li, {
        children: "Dead Terminal"
      }), "\n", _jsx(_components.li, {
        children: "Bio Lab"
      }), "\n"]
    }), _jsxs(_components.p, {
      children: ["If Bio Lab remains locked, make sure the Dead Terminal run reached its proper completion screen on ", _jsx(_components.strong, {
        children: "Default"
      }), ", rather than ending early or using a mode that does not satisfy the campaign unlock condition. Return to the map selection screen after the run so the game can display the new arena."]
    }), _jsx(_components.h2, {
      children: "Recommended team for clearing Dead Terminal"
    }), _jsxs(_components.p, {
      children: ["A safe lineup is ", _jsx(_components.strong, {
        children: "Tank + SWAT + Huntress"
      }), ". Tank improves survival, SWAT handles normal waves with consistent fire, and Huntress supplies critical and boss damage. Another beginner-friendly option is ", _jsx(_components.strong, {
        children: "SWAT + Tank + Engineer"
      }), ", especially when automated defenses already have strong permanent upgrades."]
    }), _jsx(_components.p, {
      children: "During the run:"
    }), _jsxs(_components.ul, {
      children: ["\n", _jsx(_components.li, {
        children: "Complete one primary weapon before spreading levels across many skills."
      }), "\n", _jsx(_components.li, {
        children: "Take movement speed so obstacles and crowded lanes do not trap the squad."
      }), "\n", _jsx(_components.li, {
        children: "Reserve at least one strong single-target attack for the boss."
      }), "\n", _jsx(_components.li, {
        children: "Choose rescued survivors that support the leader's existing damage bonuses."
      }), "\n", _jsx(_components.li, {
        children: "Use permanent Camp and character upgrades if damage falls behind late in the run."
      }), "\n"]
    }), _jsx(_components.h2, {
      children: "Bio Lab and the version 1.0 update"
    }), _jsx(_components.p, {
      children: "Bio Lab was added as part of the full version 1.0 release on August 20, 2026. Early Access guides written before that update may call Dead Terminal the last map or describe an incomplete unlock chain. Those guides are historically accurate for their patch but no longer represent the current game."
    }), _jsx(_components.h2, {
      children: "Unlocking Boss Rush and Infinite mode"
    }), _jsx(_components.p, {
      children: "These are separate from unlocking Bio Lab:"
    }), _jsxs(_components.ul, {
      children: ["\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Boss Rush:"
        }), " Complete the Hardcore challenge for the relevant map."]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Infinite mode:"
        }), " Reach 30 minutes in Endurance on the relevant arena."]
      }), "\n"]
    }), _jsx(_components.p, {
      children: "Clearing those modes is useful for extended progression, but neither is required simply to open the final map."
    }), _jsx(_components.h2, {
      children: "Quick answer"
    }), _jsxs(_components.p, {
      children: ["Complete ", _jsx(_components.strong, {
        children: "Dead Terminal on Default mode"
      }), ", then return to map selection. Bio Lab should become available as the fifth and final version 1.0 arena."]
    }), _jsx(_components.h2, {
      children: "Collected sources"
    }), _jsxs(_components.p, {
      children: ["This page uses only the supplied research sources. Store, catalog, price, compatibility, and patch-sensitive details can change; where the collected sources do not resolve a point, it is marked ", _jsx(_components.strong, {
        children: "待确认"
      }), "."]
    }), _jsxs(_components.ul, {
      children: ["\n", _jsx(_components.li, {
        children: _jsx(_components.a, {
          href: "https://steamcommunity.com/app/2163330/discussions/0/830459392060113218/",
          children: "Collected source 1"
        })
      }), "\n", _jsx(_components.li, {
        children: _jsx(_components.a, {
          href: "https://yetanother-zombie-survivors.wiki/en/maps/yet-another-zombie-survivors-unlock-maps",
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
