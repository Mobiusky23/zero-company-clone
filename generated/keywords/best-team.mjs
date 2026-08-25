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
    eyebrow: "Guide",
    title: "Yet Another Zombie Survivors Best Team: Strong Squads for Version 1.0",
    date: "Last reviewed: August 25, 2026.",
    children: [_jsxs(_components.p, {
      children: ["There is no single best team for every run in ", _jsx(_components.em, {
        children: "Yet Another Zombie Survivors"
      }), ". The strongest squad depends on whether you need safe early progression, boss damage, crowd control, or a build for long Endurance runs. In version 1.0, a squad can contain a leader and up to two survivors rescued from SOS markers. The leader receives the full benefit of their personal perks, so leader selection matters as much as the three-character lineup."]
    }), _jsx(ArticleImage, {
      src: "/yazs/gameplay-poster-2.avif",
      alt: "Yet Another Zombie Survivors Best Team: Strong Squads for Version 1.0 official game visual"
    }), _jsx(_components.h2, {
      children: "Best all-around team: Tank, Huntress, and SWAT"
    }), _jsxs(_components.p, {
      children: ["The collected community sources recommend ", _jsx(_components.strong, {
        children: "Tank + Huntress + SWAT"
      }), " as a dependable general-purpose team. This is a sourced starting point, not an official or universal ranking."]
    }), _jsxs(_components.ul, {
      children: ["\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Tank"
        }), " provides durability and powerful kinetic weapons. His forgiving early game gives the squad time to assemble its core upgrades."]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Huntress"
        }), " supplies critical-hit scaling and strong single-target damage, making bosses and elite enemies easier to handle."]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "SWAT"
        }), " adds consistent automatic fire, excellent projectile coverage, and reliable damage throughout the run."]
      }), "\n"]
    }), _jsx(_components.p, {
      children: "Use Tank as leader when survival is the main problem. Use Huntress as leader when the build already feels safe and faster boss kills are the priority. SWAT is a comfortable leader for players who prefer steady ranged damage without relying on a narrow combo."
    }), _jsx(_components.h2, {
      children: "Other strong team combinations"
    }), _jsx(_components.p, {
      children: "| Team | Best for | Why it works |\n|---|---|---|\n| SWAT + Tank + Engineer | New players and campaign progress | Simple weapons, dependable damage, and automated support |\n| Ghost + Medic + Pyro | Poison and close-range builds | Rapid hits, poison support, healing, and strong area damage |\n| Tank + Ghost + Pyro | Defensive Endurance runs | Tank absorbs pressure while Ghost and Pyro clear enemies around the squad |\n| Huntress + SWAT + Ghost | Critical-hit damage | Multiple fast attacks benefit from critical chance and damage bonuses |\n| Ranger + Huntress + Medic | Mobile support play | Critical scaling, companion pressure, healing, and good boss control |\n| Huntress + Medic + Engineer | Freeze/control builds | Crowd control and healing create room for turrets and precision attacks |"
    }), _jsx(_components.h2, {
      children: "How to build the team correctly"
    }), _jsx(_components.p, {
      children: "A good lineup can still fail if its upgrades pull in three unrelated directions. Choose a primary damage plan early—kinetic, critical, poison, freeze, fire, or automated weapons—and prioritize upgrades that improve several squad attacks at once. Complete one or two important weapons before spreading points across every available skill."
    }), _jsx(_components.p, {
      children: "Cooldown reduction is especially valuable for ability-heavy teams such as Ghost, Engineer, and Medic. Critical chance and critical damage favor Huntress, SWAT, Ranger, and fast multi-hit weapons. Defensive upgrades become more important when entering Endurance or higher Torment levels, where enemies remain dangerous long after a normal run would end."
    }), _jsx(_components.p, {
      children: "When an SOS choice appears, do not recruit solely because a character is popular. Check whether the survivor supports the upgrades already taken. A slightly weaker character with matching damage bonuses is often more useful than a high-tier character who forces the run into a second, incompatible build."
    }), _jsx(_components.h2, {
      children: "Final recommendation"
    }), _jsxs(_components.p, {
      children: ["Start with ", _jsx(_components.strong, {
        children: "Tank + Huntress + SWAT"
      }), " if you want one team that performs well in most content. Switch to ", _jsx(_components.strong, {
        children: "Ghost + Medic + Pyro"
      }), " for poison-focused runs, or ", _jsx(_components.strong, {
        children: "SWAT + Tank + Engineer"
      }), " for a straightforward beginner squad. The real best team is the one whose leader perk, weapons, and global upgrades reinforce the same win condition."]
    }), _jsx(_components.h2, {
      children: "Source Notes"
    }), _jsx(_components.p, {
      children: "The Steam discussion contains player-tested team ideas and damage-type observations. The second source provides post-1.0 team recommendations. Community builds are useful starting points, but balance changes and personal upgrade choices can alter their results."
    }), _jsx(_components.h2, {
      children: "Collected sources"
    }), _jsxs(_components.p, {
      children: ["This page uses only the supplied research sources. Store, catalog, price, compatibility, and patch-sensitive details can change; where the collected sources do not resolve a point, it is marked ", _jsx(_components.strong, {
        children: "待确认"
      }), "."]
    }), _jsxs(_components.ul, {
      children: ["\n", _jsx(_components.li, {
        children: _jsx(_components.a, {
          href: "https://steamcommunity.com/app/2163330/discussions/0/599662719724277552/",
          children: "Collected source 1"
        })
      }), "\n", _jsx(_components.li, {
        children: _jsx(_components.a, {
          href: "https://yet-another-zombie-survivors.online/best-team/",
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
