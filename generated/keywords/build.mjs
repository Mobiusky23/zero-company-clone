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
    eyebrow: "Guide",
    title: "Yet Another Zombie Survivors Builds: Three Reliable Squad Setups",
    date: "Last reviewed: August 25, 2026.",
    children: [_jsxs(_components.p, {
      children: ["A build in ", _jsx(_components.em, {
        children: "Yet Another Zombie Survivors"
      }), " is more than a list of three characters. It combines a leader, two rescued survivors, selected weapons and abilities, and an upgrade order that keeps the squad effective from the opening minutes through the final boss. The most reliable builds concentrate on one shared source of scaling instead of upgrading every skill equally."]
    }), _jsx(ArticleImage, {
      src: "/yazs/gameplay-poster-2.avif",
      alt: "Yet Another Zombie Survivors Builds: Three Reliable Squad Setups official game visual"
    }), _jsx(_components.h2, {
      children: "Build 1: Critical automatic fire"
    }), _jsxs(_components.p, {
      children: [_jsx(_components.strong, {
        children: "Team:"
      }), " Tank, Huntress, SWAT", _jsx(_components.br, {}), "\n", _jsx(_components.strong, {
        children: "Core tools:"
      }), " Minigun, Assault Rifle, Eagle Eye", _jsx(_components.br, {}), "\n", _jsx(_components.strong, {
        children: "Best for:"
      }), " General progression and boss damage"]
    }), _jsx(_components.p, {
      children: "This build combines Tank's safe opening with Huntress critical bonuses and SWAT's rapid fire. Fast automatic weapons create many chances to trigger critical hits, while Tank prevents the squad from collapsing before the build is complete."
    }), _jsx(_components.p, {
      children: "Prioritize one reliable automatic weapon, then critical chance, critical damage, attack speed, and cooldown or reload improvements. Avoid spending too many early levels on unrelated elemental skills. Tank is the safest leader; Huntress is the aggressive option when survivability is already comfortable."
    }), _jsx(_components.h2, {
      children: "Build 2: Iron Turtle"
    }), _jsxs(_components.p, {
      children: [_jsx(_components.strong, {
        children: "Team:"
      }), " Engineer, Ghost, Pyro", _jsx(_components.br, {}), "\n", _jsx(_components.strong, {
        children: "Core tools:"
      }), " Electric Turret, Dome Shield, Laser, Wind Cutter or other Ghost multi-hit skills, Flamethrower", _jsx(_components.br, {}), "\n", _jsx(_components.strong, {
        children: "Best for:"
      }), " Defensive play and dense enemy waves"]
    }), _jsx(_components.p, {
      children: "Engineer establishes a protected damage zone, Ghost adds fast attacks, and Pyro burns groups that push through the perimeter. Cooldown reduction improves almost every part of the setup, so it should be one of the first global stats considered."
    }), _jsx(_components.p, {
      children: "Finish the turret or primary defensive tool before investing heavily in secondary attacks. The build becomes much stronger once the shield and area damage can operate continuously. It is less mobile than the critical-fire build, so keep an escape lane open and do not allow environmental obstacles to trap the squad."
    }), _jsx(_components.h2, {
      children: "Build 3: Poison Ninja"
    }), _jsxs(_components.p, {
      children: [_jsx(_components.strong, {
        children: "Team:"
      }), " Ghost, Medic, Pyro", _jsx(_components.br, {}), "\n", _jsx(_components.strong, {
        children: "Core tools:"
      }), " Thousand Cuts, fast Ghost attacks, Medic healing/poison effects, Pyro area attacks", _jsx(_components.br, {}), "\n", _jsx(_components.strong, {
        children: "Best for:"
      }), " Sustained damage and longer runs"]
    }), _jsx(_components.p, {
      children: "The Poison Ninja setup wins through repeated hits and damage over time. Ghost applies pressure quickly, Medic stabilizes mistakes and supports poison effects, and Pyro gives the team broad coverage. Take cooldown reduction and upgrades that improve several rapid-hit skills. Healing is valuable, but it should support the damage plan rather than replace it."
    }), _jsx(_components.h2, {
      children: "Upgrade order that works for most builds"
    }), _jsxs(_components.ol, {
      children: ["\n", _jsx(_components.li, {
        children: "Establish one dependable weapon during the opening levels."
      }), "\n", _jsx(_components.li, {
        children: "Recruit survivors who support the same damage plan."
      }), "\n", _jsx(_components.li, {
        children: "Complete the primary weapon or ability instead of leaving many skills half-upgraded."
      }), "\n", _jsx(_components.li, {
        children: "Add multiplicative stats such as critical damage, attack speed, cooldown reduction, or elemental bonuses."
      }), "\n", _jsx(_components.li, {
        children: "Take enough defense and movement speed to survive the map and difficulty level."
      }), "\n", _jsx(_components.li, {
        children: "Use late levels for secondary coverage, boss damage, or sustain."
      }), "\n"]
    }), _jsx(_components.p, {
      children: "Random upgrade choices mean no run follows a perfect script. If a core skill does not appear, build around the strongest compatible option already offered rather than wasting rerolls on a single ideal result."
    }), _jsx(_components.h2, {
      children: "Relevant video"
    }), _jsxs(_components.p, {
      children: ["The build source includes a video demonstrating related build concepts:", _jsx(_components.br, {}), "\n", "https://www.youtube.com/watch?v=9Rmk5COJb4c"]
    }), _jsxs(_components.p, {
      children: [_jsx(_components.strong, {
        children: "Relevance:"
      }), " High. It is directly connected to the build page and is useful as a visual supplement, although viewers should check the video's game version before copying exact values."]
    }), _jsx(_components.h2, {
      children: "Collected sources"
    }), _jsxs(_components.p, {
      children: ["This page uses only the supplied research sources. Store, catalog, price, compatibility, and patch-sensitive details can change; where the collected sources do not resolve a point, it is marked ", _jsx(_components.strong, {
        children: "待确认"
      }), "."]
    }), _jsxs(_components.ul, {
      children: ["\n", _jsx(_components.li, {
        children: _jsx(_components.a, {
          href: "https://yetanotherzombiesurvivors.wiki/players/builds/",
          children: "Collected source 1"
        })
      }), "\n", _jsx(_components.li, {
        children: _jsx(_components.a, {
          href: "https://www.yetanotherzombiesurvivorswiki.wiki/builds/Yet-Another-Zombie-Survivors-best-build",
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
