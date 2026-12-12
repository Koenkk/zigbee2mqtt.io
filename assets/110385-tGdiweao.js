import { P as openBlock, m as createStaticVNode, u as createElementBlock } from "./runtime-core.esm-bundler-Bu1p2fO_.js";
import { t as _plugin_vue_export_helper_default } from "./app-8E3PJAVb.js";
// docs/devices/110385.md
var _pageData = JSON.parse("{\"path\":\"/devices/110385.html\",\"title\":\"\",\"lang\":\"en-US\",\"frontmatter\":{\"pageClass\":\"content-page\"},\"filePathRelative\":\"devices/110385.md\"}");
var _sfc_main = { name: "110385.md" };
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
	return openBlock(), createElementBlock("div", null, [..._cache[0] || (_cache[0] = [createStaticVNode("<h2 id=\"notes\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#notes\"><span>Notes</span></a></h2><h3 id=\"pairing\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#pairing\"><span>Pairing</span></a></h3><p>During testing, the bulb needed to be physically close to the Zigbee coordinator to join the network.</p><h3 id=\"color-temperature\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#color-temperature\"><span>Color temperature</span></a></h3><p>The packaging specifies a color-temperature range of 2200–6500 K. The tested bulb reports a Zigbee physical range of 153–370 mired (approximately 2700–6500 K). A direct Zigbee request for 454 mired (approximately 2200 K) resulted in a read-back of 370 mired.</p>", 5)])]);
}
var _110385_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main, [["render", _sfc_render]]);
export { _pageData, _110385_default as default };
