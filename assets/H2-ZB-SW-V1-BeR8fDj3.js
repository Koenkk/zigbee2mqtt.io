import { K as withCtx, P as openBlock, R as resolveComponent, g as createVNode, h as createTextVNode, m as createStaticVNode, s as createBaseVNode, u as createElementBlock } from "./runtime-core.esm-bundler-Bu1p2fO_.js";
import { t as _plugin_vue_export_helper_default } from "./app-8E3PJAVb.js";
// docs/devices/H2-ZB-SW-V1.md
var _pageData = JSON.parse("{\"path\":\"/devices/H2-ZB-SW-V1.html\",\"title\":\"Coselig H2-ZB-SW-V1 control via MQTT\",\"lang\":\"en-US\",\"frontmatter\":{\"pageClass\":\"device-page\",\"title\":\"Coselig H2-ZB-SW-V1 control via MQTT\",\"description\":\"Integrate your Coselig H2-ZB-SW-V1 via Zigbee2MQTT with whatever smart home infrastructure you are using without the vendor's bridge or gateway.\",\"addedAt\":\"2026-12-01T14:10:59.627Z\"},\"filePathRelative\":\"devices/H2-ZB-SW-V1.md\"}");
var _sfc_main = { name: "H2-ZB-SW-V1.md" };
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
	const _component_RouteLink = resolveComponent("RouteLink");
	return openBlock(), createElementBlock("div", null, [
		_cache[10] || (_cache[10] = createBaseVNode("h1", {
			id: "coselig-h2-zb-sw-v1",
			tabindex: "-1"
		}, [createBaseVNode("a", {
			class: "header-anchor",
			href: "#coselig-h2-zb-sw-v1"
		}, [createBaseVNode("span", null, "Coselig H2-ZB-SW-V1")])], -1)),
		createBaseVNode("table", null, [_cache[6] || (_cache[6] = createBaseVNode("thead", null, [createBaseVNode("tr", null, [createBaseVNode("th"), createBaseVNode("th")])], -1)), createBaseVNode("tbody", null, [
			_cache[2] || (_cache[2] = createBaseVNode("tr", null, [createBaseVNode("td", null, "Model"), createBaseVNode("td", null, "H2-ZB-SW-V1")], -1)),
			createBaseVNode("tr", null, [_cache[1] || (_cache[1] = createBaseVNode("td", null, "Vendor", -1)), createBaseVNode("td", null, [createVNode(_component_RouteLink, { to: "/supported-devices/#v=Coselig" }, {
				default: withCtx(() => [..._cache[0] || (_cache[0] = [createTextVNode("Coselig", -1)])]),
				_: 1
			})])]),
			_cache[3] || (_cache[3] = createBaseVNode("tr", null, [createBaseVNode("td", null, "Description"), createBaseVNode("td", null, "Four-channel switch")], -1)),
			_cache[4] || (_cache[4] = createBaseVNode("tr", null, [createBaseVNode("td", null, "Exposes"), createBaseVNode("td", null, "mode, action")], -1)),
			_cache[5] || (_cache[5] = createBaseVNode("tr", null, [createBaseVNode("td", null, "Picture"), createBaseVNode("td", null, [createBaseVNode("img", {
				src: "https://www.zigbee2mqtt.io/images/devices/H2-ZB-SW-V1.png",
				alt: "Coselig H2-ZB-SW-V1"
			})])], -1))
		])]),
		_cache[11] || (_cache[11] = createBaseVNode("h2", {
			id: "ota-updates",
			tabindex: "-1"
		}, [createBaseVNode("a", {
			class: "header-anchor",
			href: "#ota-updates"
		}, [createBaseVNode("span", null, "OTA updates")])], -1)),
		createBaseVNode("p", null, [
			_cache[8] || (_cache[8] = createTextVNode("This device supports OTA updates, for more information see ", -1)),
			createVNode(_component_RouteLink, { to: "/guide/usage/ota_updates.html" }, {
				default: withCtx(() => [..._cache[7] || (_cache[7] = [createTextVNode("OTA updates", -1)])]),
				_: 1
			}),
			_cache[9] || (_cache[9] = createTextVNode(".", -1))
		]),
		_cache[12] || (_cache[12] = createStaticVNode("<h2 id=\"exposes\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#exposes\"><span>Exposes</span></a></h2><h3 id=\"mode-enum-ch1-endpoint\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#mode-enum-ch1-endpoint\"><span>Mode (enum, ch1 endpoint)</span></a></h3><p>Input mode of the channel. Value can be found in the published state on the <code>mode_ch1</code> property. To read (<code>/get</code>) the value publish a message to topic <code>zigbee2mqtt/FRIENDLY_NAME/get</code> with payload <code>{&quot;mode_ch1&quot;: &quot;&quot;}</code>. To write (<code>/set</code>) a value publish a message to topic <code>zigbee2mqtt/FRIENDLY_NAME/set</code> with payload <code>{&quot;mode_ch1&quot;: &quot;VALUE&quot;}</code>. The possible values are: <code>button_multi</code>, <code>button_toggle</code>, <code>button_scene</code>, <code>rocker_toggle</code>, <code>rocker_follow</code>, <code>rocker_reverse</code>.</p><h3 id=\"mode-enum-ch2-endpoint\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#mode-enum-ch2-endpoint\"><span>Mode (enum, ch2 endpoint)</span></a></h3><p>Input mode of the channel. Value can be found in the published state on the <code>mode_ch2</code> property. To read (<code>/get</code>) the value publish a message to topic <code>zigbee2mqtt/FRIENDLY_NAME/get</code> with payload <code>{&quot;mode_ch2&quot;: &quot;&quot;}</code>. To write (<code>/set</code>) a value publish a message to topic <code>zigbee2mqtt/FRIENDLY_NAME/set</code> with payload <code>{&quot;mode_ch2&quot;: &quot;VALUE&quot;}</code>. The possible values are: <code>button_multi</code>, <code>button_toggle</code>, <code>button_scene</code>, <code>rocker_toggle</code>, <code>rocker_follow</code>, <code>rocker_reverse</code>.</p><h3 id=\"mode-enum-ch3-endpoint\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#mode-enum-ch3-endpoint\"><span>Mode (enum, ch3 endpoint)</span></a></h3><p>Input mode of the channel. Value can be found in the published state on the <code>mode_ch3</code> property. To read (<code>/get</code>) the value publish a message to topic <code>zigbee2mqtt/FRIENDLY_NAME/get</code> with payload <code>{&quot;mode_ch3&quot;: &quot;&quot;}</code>. To write (<code>/set</code>) a value publish a message to topic <code>zigbee2mqtt/FRIENDLY_NAME/set</code> with payload <code>{&quot;mode_ch3&quot;: &quot;VALUE&quot;}</code>. The possible values are: <code>button_multi</code>, <code>button_toggle</code>, <code>button_scene</code>, <code>rocker_toggle</code>, <code>rocker_follow</code>, <code>rocker_reverse</code>.</p><h3 id=\"mode-enum-ch4-endpoint\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#mode-enum-ch4-endpoint\"><span>Mode (enum, ch4 endpoint)</span></a></h3><p>Input mode of the channel. Value can be found in the published state on the <code>mode_ch4</code> property. To read (<code>/get</code>) the value publish a message to topic <code>zigbee2mqtt/FRIENDLY_NAME/get</code> with payload <code>{&quot;mode_ch4&quot;: &quot;&quot;}</code>. To write (<code>/set</code>) a value publish a message to topic <code>zigbee2mqtt/FRIENDLY_NAME/set</code> with payload <code>{&quot;mode_ch4&quot;: &quot;VALUE&quot;}</code>. The possible values are: <code>button_multi</code>, <code>button_toggle</code>, <code>button_scene</code>, <code>rocker_toggle</code>, <code>rocker_follow</code>, <code>rocker_reverse</code>.</p><h3 id=\"action-enum\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#action-enum\"><span>Action (enum)</span></a></h3><p>Triggered action (e.g. a button click). Value can be found in the published state on the <code>action</code> property. It&#39;s not possible to read (<code>/get</code>) or write (<code>/set</code>) this value. The possible values are: <code>toggle_ch1</code>, <code>toggle_ch2</code>, <code>toggle_ch3</code>, <code>toggle_ch4</code>, <code>brightness_move_up_ch1</code>, <code>brightness_move_up_ch2</code>, <code>brightness_move_up_ch3</code>, <code>brightness_move_up_ch4</code>, <code>brightness_move_down_ch1</code>, <code>brightness_move_down_ch2</code>, <code>brightness_move_down_ch3</code>, <code>brightness_move_down_ch4</code>, <code>brightness_stop_ch1</code>, <code>brightness_stop_ch2</code>, <code>brightness_stop_ch3</code>, <code>brightness_stop_ch4</code>, <code>color_temperature_cool_ch1</code>, <code>color_temperature_cool_ch2</code>, <code>color_temperature_cool_ch3</code>, <code>color_temperature_cool_ch4</code>, <code>color_temperature_warm_ch1</code>, <code>color_temperature_warm_ch2</code>, <code>color_temperature_warm_ch3</code>, <code>color_temperature_warm_ch4</code>, <code>color_temperature_move_cooler_ch1</code>, <code>color_temperature_move_cooler_ch2</code>, <code>color_temperature_move_cooler_ch3</code>, <code>color_temperature_move_cooler_ch4</code>, <code>color_temperature_move_warmer_ch1</code>, <code>color_temperature_move_warmer_ch2</code>, <code>color_temperature_move_warmer_ch3</code>, <code>color_temperature_move_warmer_ch4</code>, <code>color_temperature_stop_ch1</code>, <code>color_temperature_stop_ch2</code>, <code>color_temperature_stop_ch3</code>, <code>color_temperature_stop_ch4</code>, <code>on_ch1</code>, <code>on_ch2</code>, <code>on_ch3</code>, <code>on_ch4</code>, <code>off_ch1</code>, <code>off_ch2</code>, <code>off_ch3</code>, <code>off_ch4</code>, <code>scene_ch1</code>, <code>scene_ch2</code>, <code>scene_ch3</code>, <code>scene_ch4</code>.</p>", 11))
	]);
}
var H2_ZB_SW_V1_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main, [["render", _sfc_render]]);
export { _pageData, H2_ZB_SW_V1_default as default };
