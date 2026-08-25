import {jsx as _jsx, jsxs as _jsxs} from "react/jsx-runtime";
import {ArticleShell} from '@/components/article-shell';
import {ArticleImage} from '@/components/article-image';
function _createMdxContent(props) {
  const _components = {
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
    title: "Yet Another Zombie Survivors Tier List for Version 1.0",
    date: "Last reviewed: August 25, 2026.",
    children: [_jsxs(_components.p, {
      children: ["Character rankings in ", _jsx(_components.em, {
        children: "Yet Another Zombie Survivors"
      }), " depend on leader perks, permanent progression, game mode, and the upgrades offered during a run. This version 1.0 tier list is therefore a practical guide to consistency, not a claim that one survivor always produces the highest possible damage."]
    }), _jsx(ArticleImage, {
      src: "/yazs/gameplay-poster-3.avif",
      alt: "Yet Another Zombie Survivors Tier List for Version 1.0 official game visual"
    }), _jsx(_components.h2, {
      children: "Provisional community version 1.0 tier list"
    }), _jsx("div", {
      className: "article-table-wrap",
      children: _jsxs("table", {
        children: [_jsx("thead", {
          children: _jsxs("tr", {
            children: [_jsx("th", {
              scope: "col",
              children: "Tier"
            }), _jsx("th", {
              scope: "col",
              children: "Characters"
            }), _jsx("th", {
              scope: "col",
              children: "Why"
            })]
          })
        }), _jsxs("tbody", {
          children: [_jsxs("tr", {
            children: [_jsx("td", {
              children: "S"
            }), _jsx("td", {
              children: "Tank, SWAT, Medic"
            }), _jsx("td", {
              children: "Consistent value, strong team fit, and forgiving performance across many modes"
            })]
          }), _jsxs("tr", {
            children: [_jsx("td", {
              children: "A"
            }), _jsx("td", {
              children: "Ghost, Engineer, Huntress"
            }), _jsx("td", {
              children: "Excellent in focused builds, but more dependent on upgrades, positioning, or teammates"
            })]
          }), _jsxs("tr", {
            children: [_jsx("td", {
              children: "B"
            }), _jsx("td", {
              children: "Pyro"
            }), _jsx("td", {
              children: "Strong crowd coverage but less universally useful than the top all-rounders"
            })]
          }), _jsxs("tr", {
            children: [_jsx("td", {
              children: "待确认"
            }), _jsx("td", {
              children: "Mechanic, Ranger"
            }), _jsx("td", {
              children: "Newer/current context has less comparable community evidence than the older roster"
            })]
          })]
        })]
      })
    }), _jsx(_components.p, {
      children: "The “待确认” label is deliberate. Ranger was added in version 1.0, and the supplied older discussion does not include Ranger or Mechanic. Assigning them a confident letter based on that source would be misleading."
    }), _jsx(_components.h2, {
      children: "S tier"
    }), _jsxs(_components.p, {
      children: [_jsx(_components.strong, {
        children: "Tank"
      }), " is one of the safest leaders. Durability and heavy kinetic tools make difficult maps more forgiving, while almost any damage-oriented recruit can benefit from the stability he creates."]
    }), _jsxs(_components.p, {
      children: [_jsx(_components.strong, {
        children: "SWAT"
      }), " delivers dependable automatic fire and fits kinetic, projectile, reload, and critical builds. SWAT has few bad team combinations and performs well before rare upgrades appear."]
    }), _jsxs(_components.p, {
      children: [_jsx(_components.strong, {
        children: "Medic"
      }), " combines sustain with poison support. Healing becomes increasingly valuable in Endurance and higher difficulty content, although the team still needs enough damage to prevent being overwhelmed."]
    }), _jsx(_components.h2, {
      children: "A tier"
    }), _jsxs(_components.p, {
      children: [_jsx(_components.strong, {
        children: "Ghost"
      }), " can reach exceptional damage with Thousand Cuts, Kunai, Shuriken, Wind Cutter, and cooldown scaling. The weaker opening and close-range risk keep Ghost below the most consistent picks."]
    }), _jsxs(_components.p, {
      children: [_jsx(_components.strong, {
        children: "Engineer"
      }), " becomes powerful when turrets, shields, and cooldown upgrades align. Positioning and upgrade order matter more than they do for SWAT."]
    }), _jsxs(_components.p, {
      children: [_jsx(_components.strong, {
        children: "Huntress"
      }), " is a strong boss killer and critical specialist. Slower early crowd clearing can be a weakness unless another survivor supplies area damage."]
    }), _jsx(_components.h2, {
      children: "B tier"
    }), _jsxs(_components.p, {
      children: [_jsx(_components.strong, {
        children: "Pyro"
      }), " clears groups effectively and supports fire or poison-oriented teams. The character is useful, but community results are more variable and the kit can be less flexible when the needed elemental upgrades do not appear."]
    }), _jsx(_components.h2, {
      children: "Ranger and Mechanic"
    }), _jsxs(_components.p, {
      children: [_jsx(_components.strong, {
        children: "Ranger"
      }), " unlocks at Survival Level 175 and uses a crossbow, animal companions, and support bonuses involving critical chance, luck, or healing. The flexibility is promising, but a stable meta ranking requires more version 1.0 testing."]
    }), _jsxs(_components.p, {
      children: [_jsx(_components.strong, {
        children: "Mechanic"
      }), " should be judged through mechanical and equipment synergy rather than inserted into an old roster list. A well-supported Mechanic build may outperform a higher-tier character with incompatible upgrades."]
    }), _jsx(_components.h2, {
      children: "Why the source tier list is outdated"
    }), _jsx(_components.p, {
      children: "The supplied Steam discussion dates from version 0.7 in October 2024. It ranked Medic at the top, followed by Tank/SWAT, Ghost/Engineer, Huntress, and Pyro. Version 1.0 later introduced Ranger, expanded character ranks, and changed multiple skills. That old list remains useful as historical community evidence, but it is not a complete current ranking."
    }), _jsx(_components.h2, {
      children: "Best characters by role"
    }), _jsxs(_components.ul, {
      children: ["\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Best beginner leader:"
        }), " Tank or SWAT"]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Best sustain:"
        }), " Medic"]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Best boss specialist:"
        }), " Huntress"]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Best aggressive ability build:"
        }), " Ghost"]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Best automated defense:"
        }), " Engineer"]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Best crowd-focused elemental option:"
        }), " Pyro"]
      }), "\n"]
    }), _jsx(_components.p, {
      children: "Team synergy matters more than a one-letter difference. A completed A-tier build with matching upgrades will outperform a scattered S-tier squad."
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
