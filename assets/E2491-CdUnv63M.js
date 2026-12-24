import { I as withCtx, M as openBlock, P as resolveComponent, _ as createTextVNode, f as createBaseVNode, g as createStaticVNode, h as createElementBlock, t as _plugin_vue_export_helper_default, v as createVNode } from "./app-DWr2H9Jm.js";
// docs/devices/E2491.md
var _pageData = JSON.parse("{\"path\":\"/devices/E2491.html\",\"title\":\"\",\"lang\":\"en-US\",\"frontmatter\":{\"pageClass\":\"content-page\",\"redirectTo\":\"/devices/E2435_E2491.md\",\"head\":[[\"script\",{},\"{\\n  const target = \\\"/devices/E2435_E2491.html\\\";\\n  const anchor = window.location.hash.slice(1);\\n  window.location.replace(\\n    anchor && !target.includes(\\\"#\\\") ? target + \\\"#\\\" + anchor : target,\\n  );\\n}\"]]},\"filePathRelative\":\"devices/E2491.md\"}");
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
	const _component_RouteLink = resolveComponent("RouteLink");
	return openBlock(), createElementBlock("div", null, [
		_cache[3] || (_cache[3] = createStaticVNode("<h2 id=\"notes\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#notes\"><span>Notes</span></a></h2><h3 id=\"pairing\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#pairing\"><span>Pairing</span></a></h3><p>You must go through this sequence to pair the plug:</p><ol><li><strong>Hold the button until the LED flashes red and then stops (~10 seconds) to perform a factory reset.</strong><br> The plug is now in Thread pairing mode</li><li><strong>Press the button 4 times</strong></li><li><strong>Press the button 8 times.</strong><br> The plug is now in Zigbee pairing mode</li></ol>", 4)),
		createBaseVNode("p", null, [
			_cache[1] || (_cache[1] = createTextVNode("Alternatively, reset it with ", -1)),
			createVNode(_component_RouteLink, { to: "/guide/usage/touchlink.html" }, {
				default: withCtx(() => [..._cache[0] || (_cache[0] = [createTextVNode("Touchlink", -1)])]),
				_: 1
			}),
			_cache[2] || (_cache[2] = createTextVNode(".", -1))
		]),
		_cache[4] || (_cache[4] = createStaticVNode("<h3 id=\"firmware\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#firmware\"><span>Firmware</span></a></h3><ul><li>Initial batches come with v1.3.11 (20250827) preinstalled</li><li>Updates are provided over Matter.<br> Move the device to a Thread hub to update</li><li>See the available versions <a href=\"https://webui.dcl.csa-iot.org/models\" target=\"_blank\" rel=\"noopener noreferrer\">here</a> (search <em>GRILLPLATS</em> or <em>4476</em>)</li></ul>", 2))
	]);
}
var E2491_default = /*#__PURE__*/ _plugin_vue_export_helper_default({ name: "E2491.md" }, [["render", _sfc_render]]);
export { _pageData, E2491_default as default };
