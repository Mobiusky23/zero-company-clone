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
    eyebrow: "Platform and Release",
    title: "Yet Another Zombie Survivors PS5 Release Date",
    date: "Last reviewed: August 25, 2026.",
    children: [_jsxs(_components.p, {
      children: [_jsx(_components.em, {
        children: "Yet Another Zombie Survivors"
      }), " was released for ", _jsx(_components.strong, {
        children: "PlayStation 5 on August 20, 2026"
      }), ". The date is confirmed by the official PlayStation Store listing. The game also launched on PlayStation 4, with free PS4 and PS5 demos available from the same product page."]
    }), _jsx(ArticleImage, {
      src: "/yazs/trailer-poster.avif",
      alt: "Yet Another Zombie Survivors PS5 Release Date official game visual"
    }), _jsx(_components.h2, {
      children: "Was the PS5 version delayed until 2028?"
    }), _jsx(_components.p, {
      children: "No. An older Steam Community discussion referenced a distant console date, but the developer explained that it was a placeholder rather than a real release plan. The final PlayStation launch occurred alongside the version 1.0 release in August 2026."
    }), _jsx(_components.p, {
      children: "This is a useful reminder that platform-store placeholders are not confirmed release dates. When an official listing and an old forum post disagree, use the current store release information and the developer's latest announcement."
    }), _jsx(_components.h2, {
      children: "PS5 release details"
    }), _jsxs(_components.ul, {
      children: ["\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Release date:"
        }), " August 20, 2026"]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Platform:"
        }), " PS5, with a PS4 version also available"]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "US list price at review:"
        }), " $14.99"]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Demo:"
        }), " Free PS5 and PS4 demos listed"]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Players:"
        }), " One offline player"]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Remote Play:"
        }), " Supported"]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Controller feature:"
        }), " DualSense vibration function listed"]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Cloud streaming:"
        }), " PS5 streaming may be available with PlayStation Plus Premium in supported regions"]
      }), "\n"]
    }), _jsx(_components.p, {
      children: "Prices, demos, subscription benefits, and streaming availability vary by region. The game is a single-player experience; a PlayStation Plus membership is not required for ordinary offline play."
    }), _jsx(_components.h2, {
      children: "What launched with version 1.0?"
    }), _jsx(_components.p, {
      children: "The full release added or expanded major features including the Ranger survivor, Bio Lab arena, Boss Rush, Camp progression, missions, Rank 5 upgrades, new Torments, additional story content, and expanded achievement content/trophies across the broader release. Exact trophy presentation can differ by platform."
    }), _jsx(_components.h2, {
      children: "Is the PS5 version available now?"
    }), _jsx(_components.p, {
      children: "Yes. It is no longer an upcoming release. Search pages or forum answers that still say “TBA,” “2028,” or “coming later” were written before the official August 20, 2026 launch and should be treated as outdated."
    }), _jsx(_components.h2, {
      children: "Quick answer"
    }), _jsxs(_components.p, {
      children: ["The confirmed ", _jsx(_components.em, {
        children: "Yet Another Zombie Survivors"
      }), " PS5 release date is ", _jsx(_components.strong, {
        children: "August 20, 2026"
      }), ". Use the official PlayStation Store page for the live price and regional availability."]
    }), _jsx(_components.h2, {
      children: "Collected sources"
    }), _jsxs(_components.p, {
      children: ["This page uses only the supplied research sources. Store, catalog, price, compatibility, and patch-sensitive details can change; where the collected sources do not resolve a point, it is marked ", _jsx(_components.strong, {
        children: "待确认"
      }), "."]
    }), _jsxs(_components.ul, {
      children: ["\n", _jsx(_components.li, {
        children: _jsx(_components.a, {
          href: "https://store.playstation.com/en-us/concept/10010467",
          children: "Collected source 1"
        })
      }), "\n", _jsx(_components.li, {
        children: _jsx(_components.a, {
          href: "https://steamcommunity.com/app/2163330/discussions/0/664970625903834119/",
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
