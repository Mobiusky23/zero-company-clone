import {jsx as _jsx, jsxs as _jsxs} from "react/jsx-runtime";
import {ArticleShell} from '@/components/article-shell';
import {ArticleImage} from '@/components/article-image';
function _createMdxContent(props) {
  const _components = {
    h2: "h2",
    li: "li",
    p: "p",
    strong: "strong",
    ul: "ul",
    ...props.components
  };
  return _jsxs(ArticleShell, {
    locale: "en",
    eyebrow: "Beginner Guide",
    title: "Start Surviving Smarter",
    date: "Updated for version 1.0",
    children: [_jsx(_components.p, {
      children: "Yet Another Zombie Survivors is a single-player, top-down bullet heaven roguelite from Awesome Games Studio. Your squad aims and fires automatically, so your job is to move, position the team, and choose upgrades that fit together."
    }), _jsx(ArticleImage, {
      src: "/yazs/gameplay-poster-1.avif",
      alt: "Yet Another Zombie Survivors official gameplay scene"
    }), _jsx(_components.h2, {
      children: "Your first run"
    }), _jsx(_components.p, {
      children: "You begin a run with one Survivor. Answer SOS calls during the run to recruit up to two more, building a squad of no more than three Survivors."
    }), _jsxs(_components.ul, {
      children: ["\n", _jsx(_components.li, {
        children: "Keep moving and use positioning to stay clear of the undead."
      }), "\n", _jsx(_components.li, {
        children: "Choose weapons and abilities that support the team you are assembling."
      }), "\n", _jsx(_components.li, {
        children: "Look for evolutions, items, badges, damage types, and cross-Survivor synergies."
      }), "\n", _jsx(_components.li, {
        children: "Treat every run as progress: individual Survivor progression and permanent skill trees unlock more options for later attempts."
      }), "\n"]
    }), _jsx(_components.h2, {
      children: "Build the squad, not just one character"
    }), _jsx(_components.p, {
      children: "The central decision is how three Survivors work together. Compare roles and damage types, then use upgrades to turn a modest setup into a screen-filling build. The guide hub will organize current 1.0 team, tier-list, build, character, item, and map information as each entry is verified."
    }), _jsx(ArticleImage, {
      src: "/yazs/survivor-skill-tree.jpg",
      alt: "Yet Another Zombie Survivors Survivor skill tree"
    }), _jsx(_components.h2, {
      children: "What version 1.0 adds"
    }), _jsx(_components.p, {
      children: "Version 1.0 adds the Survivors' Camp, story and character missions, Friendship bonuses, Boss Rush, the Ranger, Bio Lab, and optional Torments alongside the existing arena modes."
    }), _jsx(_components.h2, {
      children: "Platform status"
    }), _jsxs(_components.p, {
      children: ["The game is available on PC, PlayStation 4, PlayStation 5, Xbox One, and Xbox Series X|S. A Nintendo Switch version is officially announced, but its release date is ", _jsx(_components.strong, {
        children: "待确认"
      }), "."]
    }), _jsx(_components.h2, {
      children: "Redemption codes"
    }), _jsx(_components.p, {
      children: _jsx(_components.strong, {
        children: "暂无"
      })
    }), _jsx(_components.p, {
      children: "No official redemption codes were found in the verified research. Unverified community claims are not listed."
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
