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
    eyebrow: "Platform and Release",
    title: "Yet Another Zombie Survivors on Nintendo Switch: Release Status",
    date: "Status checked: August 25, 2026.",
    children: [_jsxs(_components.p, {
      children: ["A Nintendo Switch version of ", _jsx(_components.em, {
        children: "Yet Another Zombie Survivors"
      }), " is planned, but it does ", _jsx(_components.strong, {
        children: "not yet have a confirmed public release date"
      }), ". Developer and launch communications say the Switch edition is expected shortly after the August 20, 2026 launch on PC, PlayStation, and Xbox."]
    }), _jsx(ArticleImage, {
      src: "/yazs/gameplay-poster-2.avif",
      alt: "Yet Another Zombie Survivors on Nintendo Switch: Release Status official game visual"
    }), _jsx(_components.h2, {
      children: "When will the Switch version release?"
    }), _jsxs(_components.p, {
      children: ["The developer has said the team is aiming to bring it to Switch as soon as possible and was reported as hoping for a release by the end of September 2026, but that target is ", _jsx(_components.strong, {
        children: "待确认"
      }), " and is not a release date. That is a development target, not a guaranteed date. Certification, optimization, or store scheduling can move it."]
    }), _jsxs(_components.p, {
      children: ["Until an eShop page or official dated announcement appears, the accurate answer is ", _jsx(_components.strong, {
        children: "coming after the other version 1.0 platforms, with the exact date to be announced"
      }), "."]
    }), _jsx(_components.h2, {
      children: "Why was Switch not simultaneous?"
    }), _jsxs(_components.p, {
      children: [_jsx(_components.em, {
        children: "Yet Another Zombie Survivors"
      }), " completed Early Access and reached version 1.0 on August 20, 2026 for Steam/GOG, PS4, PS5, Xbox One, and Xbox Series X|S. The Switch edition requires its own platform preparation and release process. A short delay does not mean it has been cancelled."]
    }), _jsx(_components.h2, {
      children: "Expected Switch content"
    }), _jsx(_components.p, {
      children: "The intended Switch release is associated with the full version 1.0 game, whose major features include:"
    }), _jsxs(_components.ul, {
      children: ["\n", _jsx(_components.li, {
        children: "Nine survivors, including Ranger"
      }), "\n", _jsx(_components.li, {
        children: "Five arenas, ending with Bio Lab"
      }), "\n", _jsx(_components.li, {
        children: "Three-character squads"
      }), "\n", _jsx(_components.li, {
        children: "Boss Rush, Endurance, and Hardcore modes"
      }), "\n", _jsx(_components.li, {
        children: "Camp, missions, Rank 5 progression, and Torments"
      }), "\n", _jsx(_components.li, {
        children: "Expanded story and achievement content"
      }), "\n"]
    }), _jsxs(_components.p, {
      children: ["Final performance targets, resolution, frame rate, download size, languages, and eShop price are ", _jsx(_components.strong, {
        children: "待确认"
      }), " until an official Nintendo listing is available."]
    }), _jsx(_components.h2, {
      children: "Relevant video"
    }), _jsxs(_components.p, {
      children: ["The supplied GameFAQs Switch page embeds this video:", _jsx(_components.br, {}), "\n", "https://www.youtube.com/watch?v=Pto7Ox1KEuA"]
    }), _jsxs(_components.p, {
      children: [_jsx(_components.strong, {
        children: "Relevance:"
      }), " Medium. It demonstrates ", _jsx(_components.em, {
        children: "Yet Another Zombie Survivors"
      }), " gameplay, but the video is labeled as Xbox Series X gameplay rather than native Nintendo Switch footage. It should not be used to claim Switch performance or visual quality."]
    }), _jsx(_components.h2, {
      children: "How to track the release"
    }), _jsx(_components.p, {
      children: "Watch the developer's official announcements, Nintendo eShop, and current console news rather than undated database pages. Some pages show “TBA 2026,” which is a release window rather than a final date."
    }), _jsx(_components.h2, {
      children: "Quick answer"
    }), _jsxs(_components.ul, {
      children: ["\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Is a Switch version planned?"
        }), " Yes."]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Is it released as of August 25, 2026?"
        }), " No confirmed release yet."]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Exact release date?"
        }), " Not announced."]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "Developer target?"
        }), " As soon as possible after version 1.0, informally hoped for by the end of September."]
      }), "\n"]
    }), _jsx(_components.h2, {
      children: "Collected sources"
    }), _jsxs(_components.p, {
      children: ["This page uses only the supplied research sources. Store, catalog, price, compatibility, and patch-sensitive details can change; where the collected sources do not resolve a point, it is marked ", _jsx(_components.strong, {
        children: "待确认"
      }), "."]
    }), _jsxs(_components.ul, {
      children: ["\n", _jsx(_components.li, {
        children: _jsx(_components.a, {
          href: "https://gonintendo.com/contents/63113-yet-another-zombie-survivors-coming-to-switch-shortly-after-aug-2026",
          children: "Collected source 1"
        })
      }), "\n", _jsx(_components.li, {
        children: _jsx(_components.a, {
          href: "https://gamefaqs.gamespot.com/switch/501142-yet-another-zombie-survivors/videos/1357684",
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
