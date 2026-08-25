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
    title: "Yet Another Zombie Survivors Guide: Beginner Tips for Version 1.0",
    date: "Last reviewed: August 25, 2026.",
    children: [_jsxs(_components.p, {
      children: [_jsx(_components.em, {
        children: "Yet Another Zombie Survivors"
      }), " is a top-down survival roguelite in which one leader can rescue two additional survivors during a run. Success comes from building a focused squad, completing a small number of strong weapons, and continuing account progression between attempts. This guide covers the systems a new player should understand first."]
    }), _jsx(ArticleImage, {
      src: "/yazs/gameplay-poster-1.avif",
      alt: "Yet Another Zombie Survivors Guide: Beginner Tips for Version 1.0 official game visual"
    }), _jsx(_components.h2, {
      children: "1. Start with a forgiving leader"
    }), _jsx(_components.p, {
      children: "SWAT and Tank are the easiest starting choices. SWAT provides steady ranged damage, while Tank offers more room for mistakes. Huntress and Ghost can produce excellent damage but depend more heavily on positioning and the right upgrades."
    }), _jsx(_components.p, {
      children: "The leader gets the full value of personal perks. Survivors rescued from SOS locations contribute their skills and a reduced form of their bonuses, so changing the leader can alter how the same team performs."
    }), _jsx(_components.h2, {
      children: "2. Build one plan, not three separate characters"
    }), _jsx(_components.p, {
      children: "Choose a shared theme such as kinetic damage, critical hits, poison, fire, freeze, or automated weapons. Recruit survivors and take global bonuses that reinforce it. For example, Tank + SWAT + Huntress creates a safe kinetic/critical team, while Engineer + Ghost + Pyro favors cooldowns and area control."
    }), _jsx(_components.p, {
      children: "A completed primary weapon is normally more valuable than five low-rank attacks. Establish one reliable damage source, improve it, then add secondary coverage."
    }), _jsx(_components.h2, {
      children: "3. Collect resources without becoming trapped"
    }), _jsx(_components.p, {
      children: "Move in broad loops so enemies gather behind the squad instead of closing from every direction. Collect experience and chests when an opening appears; do not cross an entire horde for one drop. Movement speed and pickup range can make difficult maps far more manageable."
    }), _jsx(_components.p, {
      children: "Environmental obstacles are as dangerous as enemies. Learn open areas and escape routes before committing to stationary Engineer or close-range Ghost builds."
    }), _jsx(_components.h2, {
      children: "4. Use rerolls and banishes with a purpose"
    }), _jsx(_components.p, {
      children: "Rerolls are best saved for moments when the build needs a core skill or when every offered upgrade conflicts with the chosen plan. Banish options that repeatedly dilute the pool. Do not spend all rerolls chasing a perfect internet build; random runs require adaptation."
    }), _jsx(_components.h2, {
      children: "5. Progress through maps and modes"
    }), _jsxs(_components.p, {
      children: ["The current map order is ", _jsx(_components.strong, {
        children: "Isolated City, Vile Wasteland, Green Hell, Dead Terminal, and Bio Lab"
      }), ". Complete the required run on the standard/default setting to advance. Bio Lab, the final arena in version 1.0, unlocks after completing Dead Terminal on Default mode."]
    }), _jsx(_components.p, {
      children: "Beyond normal survival, version 1.0 includes Endurance, Hardcore, Boss Rush, Torments, missions, and additional progression. Boss Rush is unlocked per map after completing its Hardcore challenge. Infinite mode becomes available after reaching 30 minutes in Endurance for the relevant arena."
    }), _jsx(_components.h2, {
      children: "6. Invest in permanent progression"
    }), _jsx(_components.p, {
      children: "Runs contribute to Survival Level, character ranks, Camp development, missions, achievements, and permanent improvements. If a map feels impossible, repeat an earlier arena, complete missions, and strengthen the account rather than forcing an underpowered setup."
    }), _jsx(_components.p, {
      children: "Version 1.0 added Rank 5 character development and expanded long-term systems. Ranger, the ninth survivor, unlocks at Survival Level 175."
    }), _jsx(_components.h2, {
      children: "7. Prepare separately for bosses"
    }), _jsx(_components.p, {
      children: "Large area attacks clear normal waves but may underperform against a single boss. Add critical damage, focused projectiles, or another single-target option before the final phase. Huntress is especially useful when boss damage is the weakness."
    }), _jsx(_components.h2, {
      children: "Common beginner mistakes"
    }), _jsxs(_components.ul, {
      children: ["\n", _jsx(_components.li, {
        children: "Taking every new skill instead of finishing core weapons"
      }), "\n", _jsx(_components.li, {
        children: "Recruiting characters with no synergy"
      }), "\n", _jsx(_components.li, {
        children: "Ignoring movement speed and defense"
      }), "\n", _jsx(_components.li, {
        children: "Standing still near obstacles"
      }), "\n", _jsx(_components.li, {
        children: "Spending all rerolls too early"
      }), "\n", _jsx(_components.li, {
        children: "Copying an old Early Access guide without checking its version"
      }), "\n"]
    }), _jsx(_components.h2, {
      children: "Best simple beginner team"
    }), _jsxs(_components.p, {
      children: ["Use ", _jsx(_components.strong, {
        children: "SWAT + Tank + Engineer"
      }), " for a straightforward introduction, or ", _jsx(_components.strong, {
        children: "Tank + Huntress + SWAT"
      }), " for a durable team with better boss damage. Once those fundamentals are comfortable, experiment with Ghost, Medic, Pyro, Mechanic, and Ranger combinations."]
    }), _jsx(_components.h2, {
      children: "Collected sources"
    }), _jsxs(_components.p, {
      children: ["This page uses only the supplied research sources. Store, catalog, price, compatibility, and patch-sensitive details can change; where the collected sources do not resolve a point, it is marked ", _jsx(_components.strong, {
        children: "待确认"
      }), "."]
    }), _jsxs(_components.ul, {
      children: ["\n", _jsx(_components.li, {
        children: _jsx(_components.a, {
          href: "https://steamcommunity.com/app/2163330/guides/",
          children: "Collected source 1"
        })
      }), "\n", _jsx(_components.li, {
        children: _jsx(_components.a, {
          href: "https://yetanotherzombie.wiki.gg/",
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
