import {jsx as _jsx, jsxs as _jsxs} from "react/jsx-runtime";
import {ArticleShell} from '@/components/article-shell';
import {ArticleImage} from '@/components/article-image';
function _createMdxContent(props) {
  const _components = {
    a: "a",
    h2: "h2",
    h3: "h3",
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
    title: "Yet Another Zombie Survivors Ghost Skills Guide",
    date: "Last reviewed: August 25, 2026.",
    children: [_jsx(_components.p, {
      children: "Ghost is a fast, aggressive survivor built around repeated attacks, short cooldowns, and close-to-mid-range pressure. The character can feel fragile in the opening minutes, but becomes one of the strongest damage dealers after the right skills receive several upgrades. Ghost works particularly well with Engineer, Medic, Tank, and critical-hit teams."
    }), _jsx(ArticleImage, {
      src: "/yazs/gameplay-poster-3.avif",
      alt: "Yet Another Zombie Survivors Ghost Skills Guide official game visual"
    }), _jsx(_components.h2, {
      children: "Ghost's important skills"
    }), _jsx(_components.h3, {
      children: "Kunai"
    }), _jsx(_components.p, {
      children: "Kunai is a dependable rapid attack and a natural early investment. Its frequent hits scale well with attack speed, cooldown reduction, critical effects, and any bonus triggered by repeated contact. Improving it early gives Ghost a stable way to clear normal enemies while waiting for rarer abilities."
    }), _jsx(_components.h3, {
      children: "Thousand Cuts"
    }), _jsx(_components.p, {
      children: "Thousand Cuts is one of Ghost's defining damage tools. Community players commonly recommend reaching at least Rank 2 quickly when the skill appears. It performs best when the squad can stay close enough to enemies for multiple hits to connect. Defensive support or movement speed makes that positioning safer."
    }), _jsx(_components.h3, {
      children: "Shuriken"
    }), _jsx(_components.p, {
      children: "Shuriken supplies ranged coverage and helps Ghost damage targets that are unsafe to approach. Version 1.0 balance notes increased part of its damage, so older guides may underrate it. It is a useful complement when the rest of the build is heavily close-range."
    }), _jsx(_components.h3, {
      children: "Wind Cutter"
    }), _jsx(_components.p, {
      children: "Wind Cutter creates broader directional pressure and benefits from positioning enemies along its path. Version 1.0 increased its travel distance, improving coverage. Use open lanes rather than firing into nearby terrain or obstacles."
    }), _jsx(_components.h3, {
      children: "Hologhost and Pulsar"
    }), _jsx(_components.p, {
      children: "Hologhost and Pulsar broaden Ghost's coverage and can reduce the need to expose the survivor at point-blank range. Their value rises with cooldown reduction and upgrades that keep abilities active more often."
    }), _jsx(_components.h2, {
      children: "Best upgrade priorities"
    }), _jsxs(_components.ol, {
      children: ["\n", _jsx(_components.li, {
        children: "Take a consistent early attack such as Kunai."
      }), "\n", _jsx(_components.li, {
        children: "Prioritize Thousand Cuts when building for close-range multi-hit damage."
      }), "\n", _jsx(_components.li, {
        children: "Add Shuriken or Wind Cutter for safer ranged coverage."
      }), "\n", _jsx(_components.li, {
        children: "Invest in cooldown reduction, attack speed, critical chance, and critical damage when offered."
      }), "\n", _jsx(_components.li, {
        children: "Add movement speed or defense before higher difficulties make close positioning too dangerous."
      }), "\n", _jsx(_components.li, {
        children: "Complete important skills instead of distributing levels evenly across every option."
      }), "\n"]
    }), _jsx(_components.h2, {
      children: "Best teammates for Ghost"
    }), _jsxs(_components.p, {
      children: [_jsx(_components.strong, {
        children: "Engineer"
      }), " is an excellent partner because turrets and shields create a safer area for Ghost to operate. ", _jsx(_components.strong, {
        children: "Tank"
      }), " absorbs pressure and gives the squad a forgiving frontline. ", _jsx(_components.strong, {
        children: "Medic"
      }), " adds healing and poison support for long runs. ", _jsx(_components.strong, {
        children: "Huntress"
      }), " can turn Ghost's frequent hits into a critical-damage engine."]
    }), _jsxs(_components.p, {
      children: ["A practical team is ", _jsx(_components.strong, {
        children: "Ghost + Engineer + Tank"
      }), " for safety, or ", _jsx(_components.strong, {
        children: "Ghost + Medic + Pyro"
      }), " for poison and sustained area damage. Choose Ghost as leader for maximum offensive identity; choose Tank or Medic as leader if survival is the limiting factor."]
    }), _jsx(_components.h2, {
      children: "Version 1.0 balance context"
    }), _jsx(_components.p, {
      children: "Older Ghost guides may show different numbers. In the 1.0 balance changes, Wind Cutter received more travel distance, Shuriken received damage adjustments, and the final Kunai Dance value was reduced. The overall lesson remains the same: Ghost needs concentrated upgrades and cooldown support, not a scattered collection of low-rank attacks."
    }), _jsx(_components.h2, {
      children: "Is Ghost worth using?"
    }), _jsx(_components.p, {
      children: "Yes. Ghost is highly effective once the build comes online, but is less forgiving than Tank or SWAT during the opening. Players who enjoy rapid abilities and active positioning will get the most from the character."
    }), _jsx(_components.h2, {
      children: "Collected sources"
    }), _jsxs(_components.p, {
      children: ["This page uses only the supplied research sources. Store, catalog, price, compatibility, and patch-sensitive details can change; where the collected sources do not resolve a point, it is marked ", _jsx(_components.strong, {
        children: "待确认"
      }), "."]
    }), _jsxs(_components.ul, {
      children: ["\n", _jsx(_components.li, {
        children: _jsx(_components.a, {
          href: "https://yet-another-zombie-survivors.fandom.com/wiki/Ghost",
          children: "Collected source 1"
        })
      }), "\n", _jsx(_components.li, {
        children: _jsx(_components.a, {
          href: "https://steamcommunity.com/app/2163330/discussions/0/615423851387469066/",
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
