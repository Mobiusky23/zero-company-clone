import {jsx as _jsx} from "react/jsx-runtime";
import {GuidesPage} from '@/components/allies-page';
function _createMdxContent(props) {
  return _jsx(GuidesPage, {
    locale: "en"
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
