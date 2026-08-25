import {jsx as _jsx} from "react/jsx-runtime";
import {HomePage} from '@/components/home-page';
function _createMdxContent(props) {
  return _jsx(HomePage, {
    locale: "zh-hans"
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
