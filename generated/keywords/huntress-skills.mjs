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
    title: "Yet Another Zombie Survivors Huntress Skills Guide",
    date: "Last reviewed: August 25, 2026.",
    children: [_jsx(_components.p, {
      children: "Huntress is a precision survivor focused on critical hits and strong single-target damage. She is particularly effective against bosses and elite enemies, although her slower attacks can make early crowd control less comfortable than SWAT or Pyro. Build Huntress around critical scaling and pair her with a teammate who can handle dense waves."
    }), _jsx(ArticleImage, {
      src: "/yazs/gameplay-poster-1.avif",
      alt: "Yet Another Zombie Survivors Huntress Skills Guide official game visual"
    }), _jsx(_components.h2, {
      children: "How to unlock Huntress"
    }), _jsxs(_components.p, {
      children: ["Huntress is commonly unlocked by surviving ", _jsx(_components.strong, {
        children: "15 minutes in Isolated City"
      }), ". If the unlock does not appear immediately, finish or exit the run normally and check the survivor selection screen."]
    }), _jsx(_components.h2, {
      children: "Main Huntress skills"
    }), _jsx(_components.h3, {
      children: "Bow"
    }), _jsx(_components.p, {
      children: "The bow is Huntress's foundation: slower than automatic weapons, but built for accurate, high-value hits. Community guides describe evolution paths that can lead toward freezing or explosive arrows. Choose the path that fills the team's weakness—control for an unsafe run, or explosion coverage when normal waves are the problem."
    }), _jsx(_components.h3, {
      children: "Eagle Eye"
    }), _jsx(_components.p, {
      children: "Eagle Eye reinforces Huntress's critical-hit identity. It becomes more valuable when several fast attacks or teammates can benefit from critical chance and critical damage. For this reason, SWAT, Ghost, and Ranger are natural partners."
    }), _jsx(_components.h3, {
      children: "Arrow Rain"
    }), _jsx(_components.p, {
      children: "Arrow Rain provides broader area coverage than the standard bow. It helps correct Huntress's weakness against groups and is a strong investment when the squad already has enough direct boss damage."
    }), _jsx(_components.h3, {
      children: "Decoy"
    }), _jsx(_components.p, {
      children: "Decoy adds control and breathing room. It can redirect pressure long enough for Huntress to reposition, collect experience, or keep firing at a priority target. Community references place it among her later-rank options, so exact availability depends on character progression."
    }), _jsx(_components.h2, {
      children: "Best upgrade priorities"
    }), _jsxs(_components.ol, {
      children: ["\n", _jsx(_components.li, {
        children: "Establish a reliable bow attack."
      }), "\n", _jsx(_components.li, {
        children: "Add enough area coverage to prevent normal enemies from surrounding the squad."
      }), "\n", _jsx(_components.li, {
        children: "Increase critical chance and critical damage."
      }), "\n", _jsx(_components.li, {
        children: "Improve attack speed, projectile behavior, or cooldown where the offered skill benefits."
      }), "\n", _jsx(_components.li, {
        children: "Add movement speed because Huntress relies on maintaining safe firing distance."
      }), "\n", _jsx(_components.li, {
        children: "Complete the most important skills before opening too many secondary choices."
      }), "\n"]
    }), _jsx(_components.h2, {
      children: "Best Huntress teams"
    }), _jsxs(_components.p, {
      children: [_jsx(_components.strong, {
        children: "Tank + Huntress + SWAT"
      }), " is the best general-purpose combination: Tank keeps the run stable, SWAT clears waves, and Huntress handles bosses. ", _jsx(_components.strong, {
        children: "Huntress + Ghost + Ranger"
      }), " leans harder into critical synergy. ", _jsx(_components.strong, {
        children: "Huntress + Medic + Engineer"
      }), " trades speed for healing, control, and automated protection."]
    }), _jsx(_components.p, {
      children: "Use Huntress as leader when maximizing critical damage is more important than safety. Use Tank as leader when attempting a new map or high difficulty."
    }), _jsx(_components.h2, {
      children: "Version 1.0 note"
    }), _jsx(_components.p, {
      children: "The version 1.0 balance update reduced the firing arc of Huntress's Tier 2 and Tier 3 weapon stages from 30 degrees to 20 degrees. Older screenshots and videos may therefore show wider behavior. Exact numerical values can change with patches, but her role as a critical and boss-damage specialist remains consistent."
    }), _jsx(_components.h2, {
      children: "Is Huntress good for beginners?"
    }), _jsx(_components.p, {
      children: "Huntress is strong but less forgiving than Tank or SWAT. New players should pair her with reliable crowd clearing and avoid taking only slow, single-target attacks. Once critical upgrades are established, she becomes one of the most effective boss killers in the roster."
    }), _jsx(_components.h2, {
      children: "Collected sources"
    }), _jsxs(_components.p, {
      children: ["This page uses only the supplied research sources. Store, catalog, price, compatibility, and patch-sensitive details can change; where the collected sources do not resolve a point, it is marked ", _jsx(_components.strong, {
        children: "待确认"
      }), "."]
    }), _jsxs(_components.ul, {
      children: ["\n", _jsx(_components.li, {
        children: _jsx(_components.a, {
          href: "https://yet-another-zombie-survivors.fandom.com/wiki/Huntress",
          children: "Collected source 1"
        })
      }), "\n", _jsx(_components.li, {
        children: _jsx(_components.a, {
          href: "https://yetanotherzombie.wiki.gg/wiki/Huntress",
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
