import {jsx as _jsx, jsxs as _jsxs} from "react/jsx-runtime";
import {ArticleShell} from '@/components/article-shell';
import {ArticleImage} from '@/components/article-image';
function _createMdxContent(props) {
  const _components = {
    a: "a",
    em: "em",
    h2: "h2",
    h3: "h3",
    li: "li",
    p: "p",
    ul: "ul",
    ...props.components
  };
  return _jsxs(ArticleShell, {
    locale: "en",
    eyebrow: "News Article",
    title: "Lead Zero Company To Victory on August 27",
    date: "June 9, 2026",
    children: [_jsx(ArticleImage, {
      src: "https://drop-assets.ea.com/images/6zaJv42wpXWWFnQgY3PZxb/283ff0feda23a2fe4452dd5a501e9056/30.jpg?im=AspectCrop=(16,9),xPosition=.5,yPosition=.5;Resize=(1280)&q=85",
      alt: "Four Zero Company operatives cross rocky terrain"
    }), _jsx(_components.p, {
      children: _jsx(_components.em, {
        children: "The Clone Wars™ are coming to an end…"
      })
    }), _jsx(_components.p, {
      children: _jsx(_components.em, {
        children: "The once-united Galactic Republic has fractured into a galaxy-spanning war with the newly formed Separatist Alliance. But what if another war was hiding beneath this one—a shadow conflict that will truly determine the fate of the galaxy?"
      })
    }), _jsx(_components.p, {
      children: "You play as Hawks, a former Republic officer and the commander of Zero Company, an unconventional outfit of elite operatives hired to get the job done. Together they must hunt Kundri Fathom, the mysterious leader of the Infinite Coil."
    }), _jsxs(_components.p, {
      children: ["This is ", _jsx(_components.a, {
        href: "/games/starwars/zero-company",
        children: "Star Wars Zero Company™"
      }), ", a single-player turn-based tactics game developed by Bit Reactor in collaboration with Lucasfilm Games, launching August 27 on PC, PlayStation 5, and Xbox Series X|S."]
    }), _jsx(ArticleImage, {
      src: "https://drop-assets.ea.com/images/7BsVYONszbsxyiZU3OjRfj/bf06de5eda883dad6b694c86074b057d/New_Project__6_.png?im=AspectCrop=(16,9),xPosition=.5,yPosition=.5;Resize=(1280)&q=85",
      alt: "Official gameplay trailer"
    }), _jsx(_components.p, {
      children: "Your campaign starts now. Meet the core members of Zero Company, learn how to command your squad in the field, and manage them between missions at the Den."
    }), _jsx(_components.h2, {
      children: "Table of contents"
    }), _jsxs(_components.ul, {
      children: ["\n", _jsx(_components.li, {
        children: _jsx(_components.a, {
          href: "#meet-zero-company",
          children: "Meet Zero Company"
        })
      }), "\n", _jsx(_components.li, {
        children: _jsx(_components.a, {
          href: "#battlefield-basics",
          children: "Battlefield basics"
        })
      }), "\n", _jsx(_components.li, {
        children: _jsx(_components.a, {
          href: "#the-den",
          children: "The Den"
        })
      }), "\n"]
    }), _jsx(_components.h2, {
      children: "Meet Zero Company"
    }), _jsx(_components.p, {
      children: "Your company can include preset and custom Operators. Preset Operators join as the story unfolds; custom Operators are recruited and tailored by you."
    }), _jsx(_components.h3, {
      children: "Hawks"
    }), _jsx(ArticleImage, {
      src: "https://drop-assets.ea.com/images/37kRjrq0gXklT4ODbtBe1g/5792c1e2ba18633a80d4faa0940d6e5f/25.jpg?im=AspectCrop=(16,9),xPosition=.5,yPosition=.5;Resize=(1280)&q=85",
      alt: "Hawks"
    }), _jsx(_components.p, {
      children: "Once a captain in the Grand Army of the Republic, Hawks now leads Zero Company. Cool and decisive, he will work with anyone who can get the mission done."
    }), _jsx(_components.h3, {
      children: "Trick"
    }), _jsx(ArticleImage, {
      src: "https://drop-assets.ea.com/images/4eZxDFsXnv25QuuKXdToac/9ff68008675a7e211298160fe16da7b0/23.jpg?im=AspectCrop=(16,9),xPosition=.5,yPosition=.5;Resize=(1280)&q=85",
      alt: "Trick"
    }), _jsx(_components.p, {
      children: "Formerly known as CT-3301, Trick is a seasoned professional soldier and has fought alongside Hawks since their service in the Republic military."
    }), _jsx(_components.h2, {
      children: "Battlefield basics"
    }), _jsx(_components.p, {
      children: "In tactical missions you command your squad from an isometric perspective through intense, turn-based ground combat. Every squad member has three Action Points per turn to move, attack, enter overwatch, use utility items, or activate abilities."
    }), _jsx(ArticleImage, {
      src: "https://drop-assets.ea.com/images/5pihh4TxoSnrTWcdsol2tJ/a529e6719d932ace4c66f2d8a320f699/12__1_.jpg?im=AspectCrop=(16,9),xPosition=.5,yPosition=.5;Resize=(1280)&q=85",
      alt: "Turn-based tactical combat"
    }), _jsx(_components.p, {
      children: "Build Advantage by landing hits, use cover to stay alive, and combine each Operator’s specialty with the rest of the squad. On standard difficulty, three injuries can mean permanent death."
    }), _jsx(_components.h2, {
      children: "The Den"
    }), _jsx(ArticleImage, {
      src: "https://drop-assets.ea.com/images/1xqPuDLpReE3XFSXsPwgaW/752c84644fe47c7eac5422c6c6ceceae/32.jpg?im=AspectCrop=(16,9),xPosition=.5,yPosition=.5;Resize=(1280)&q=85",
      alt: "The Den command center"
    }), _jsx(_components.p, {
      children: "Hidden inside a vast hangar on Kafrene Ring, the Den is Zero Company’s headquarters. Plan operations, recruit and equip Operators, treat injuries, upgrade facilities, and prepare for the Infinite Coil’s next threat."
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
