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
    eyebrow: "Keys and Pricing",
    title: "Yet Another Zombie Survivors Price History and Lowest Price",
    date: "Price data checked: August 25, 2026. Store prices can change without notice.",
    children: [_jsxs(_components.p, {
      children: ["The standard US Steam price for ", _jsx(_components.em, {
        children: "Yet Another Zombie Survivors"
      }), " is ", _jsx(_components.strong, {
        children: "$14.99"
      }), ". Following the version 1.0 launch on August 20, 2026, SteamDB recorded a ", _jsx(_components.strong, {
        children: "35% launch discount"
      }), ", reducing the US price to ", _jsx(_components.strong, {
        children: "$9.74"
      }), " through September 3, 2026. SteamDB's recorded historical low for the US region is ", _jsx(_components.strong, {
        children: "$6.99"
      }), ", reached while the game was still in Early Access."]
    }), _jsx(ArticleImage, {
      src: "/yazs/gameplay-poster-3.avif",
      alt: "Yet Another Zombie Survivors Price History and Lowest Price official game visual"
    }), _jsx(_components.h2, {
      children: "Current and historical prices"
    }), _jsx("div", {
      className: "article-table-wrap",
      children: _jsxs("table", {
        children: [_jsx("thead", {
          children: _jsxs("tr", {
            children: [_jsx("th", {
              scope: "col",
              children: "Region"
            }), _jsx("th", {
              scope: "col",
              children: "Regular/current reference"
            }), _jsx("th", {
              scope: "col",
              children: "Recorded low"
            })]
          })
        }), _jsxs("tbody", {
          children: [_jsxs("tr", {
            children: [_jsx("td", {
              children: "United States"
            }), _jsx("td", {
              children: "$14.99 regular; $9.74 launch sale"
            }), _jsx("td", {
              children: "$6.99"
            })]
          }), _jsxs("tr", {
            children: [_jsx("td", {
              children: "Hong Kong"
            }), _jsx("td", {
              children: "HK$61.75 during the checked promotion"
            }), _jsx("td", {
              children: "HK$46.20"
            })]
          })]
        })]
      })
    }), _jsx(_components.p, {
      children: "These figures reflect the SteamDB record visible on the review date. Regional pricing, currency conversion, VAT, and store-specific promotions can produce different totals."
    }), _jsx(_components.h2, {
      children: "Release milestones that affect the chart"
    }), _jsxs(_components.p, {
      children: ["The game entered Steam Early Access on ", _jsx(_components.strong, {
        children: "July 13, 2023"
      }), " and reached version 1.0 on ", _jsx(_components.strong, {
        children: "August 20, 2026"
      }), ". Historical lows from the Early Access period should not automatically be treated as a likely short-term discount for the finished version. Major updates and launch promotions can reset the practical value comparison."]
    }), _jsx(_components.h2, {
      children: "SteamDB versus IsThereAnyDeal"
    }), _jsxs(_components.p, {
      children: [_jsx(_components.strong, {
        children: "SteamDB"
      }), " is useful for viewing Steam's regional price history and discount graph. It can show the regular price, current Steam discount, previous lows, and dates."]
    }), _jsxs(_components.p, {
      children: [_jsx(_components.strong, {
        children: "IsThereAnyDeal"
      }), " tracks prices across authorized PC stores. It is useful when comparing legitimate Steam or GOG offers and setting a price alert. Its lowest price may differ from SteamDB because the services cover different store sets and regions."]
    }), _jsx(_components.p, {
      children: "Neither source is the seller. Confirm the final price, activation platform, region, and refund policy on the actual store checkout page."
    }), _jsx(_components.h2, {
      children: "Is the current price a good deal?"
    }), _jsx(_components.p, {
      children: "The $9.74 launch offer is not the all-time US low, but it is a substantial reduction from the $14.99 version 1.0 list price. Players who want the full release immediately may consider it reasonable. Anyone focused only on the lowest possible price can set an alert near the historical $6.99 mark, with no guarantee that the same discount will return soon."
    }), _jsx(_components.h2, {
      children: "Buying tips"
    }), _jsxs(_components.ul, {
      children: ["\n", _jsx(_components.li, {
        children: "Compare prices in your own region, not a converted US figure."
      }), "\n", _jsx(_components.li, {
        children: "Check whether the offer is for Steam, GOG, or another platform."
      }), "\n", _jsx(_components.li, {
        children: "Prefer authorized stores when refund rights and account security matter."
      }), "\n", _jsx(_components.li, {
        children: "Distinguish a game key from an account, gift, or restricted activation product."
      }), "\n", _jsx(_components.li, {
        children: "Recheck the official store because price trackers can be delayed."
      }), "\n"]
    }), _jsx(_components.h2, {
      children: "Quick price summary"
    }), _jsx(_components.p, {
      children: "The regular US Steam price is $14.99, the checked 1.0 launch price is $9.74, and the recorded US historical low is $6.99. Use the linked trackers for live data before publishing or making a purchase decision."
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
