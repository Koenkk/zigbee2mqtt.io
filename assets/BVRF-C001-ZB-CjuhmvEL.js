import { I as withCtx, M as openBlock, P as resolveComponent, _ as createTextVNode, f as createBaseVNode, g as createStaticVNode, h as createElementBlock, t as _plugin_vue_export_helper_default, v as createVNode } from "./app-CrqmFKXX.js";
// docs/devices/BVRF-C001-ZB.md
var _pageData = JSON.parse("{\"path\":\"/devices/BVRF-C001-ZB.html\",\"title\":\"Beca BVRF-C001-ZB control via MQTT\",\"lang\":\"en-US\",\"frontmatter\":{\"pageClass\":\"device-page\",\"title\":\"Beca BVRF-C001-ZB control via MQTT\",\"description\":\"Integrate your Beca BVRF-C001-ZB via Zigbee2MQTT with whatever smart home infrastructure you are using without the vendor's bridge or gateway.\",\"addedAt\":\"2026-12-31T16:51:17.933Z\"},\"filePathRelative\":\"devices/BVRF-C001-ZB.md\"}");
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
	const _component_RouteLink = resolveComponent("RouteLink");
	return openBlock(), createElementBlock("div", null, [
		_cache[8] || (_cache[8] = createBaseVNode("h1", {
			id: "beca-bvrf-c001-zb",
			tabindex: "-1"
		}, [createBaseVNode("a", {
			class: "header-anchor",
			href: "#beca-bvrf-c001-zb"
		}, [createBaseVNode("span", null, "Beca BVRF-C001-ZB")])], -1)),
		createBaseVNode("table", null, [_cache[6] || (_cache[6] = createBaseVNode("thead", null, [createBaseVNode("tr", null, [createBaseVNode("th"), createBaseVNode("th")])], -1)), createBaseVNode("tbody", null, [
			_cache[2] || (_cache[2] = createBaseVNode("tr", null, [createBaseVNode("td", null, "Model"), createBaseVNode("td", null, "BVRF-C001-ZB")], -1)),
			createBaseVNode("tr", null, [_cache[1] || (_cache[1] = createBaseVNode("td", null, "Vendor", -1)), createBaseVNode("td", null, [createVNode(_component_RouteLink, { to: "/supported-devices/#v=Beca" }, {
				default: withCtx(() => [..._cache[0] || (_cache[0] = [createTextVNode("Beca", -1)])]),
				_: 1
			})])]),
			_cache[3] || (_cache[3] = createBaseVNode("tr", null, [createBaseVNode("td", null, "Description"), createBaseVNode("td", null, "VRF/VRV central air-conditioning thermostat")], -1)),
			_cache[4] || (_cache[4] = createBaseVNode("tr", null, [createBaseVNode("td", null, "Exposes"), createBaseVNode("td", null, "state, climate (system_mode, fan_mode, current_heating_setpoint, local_temperature), local_temperature_calibration, child_lock, brightness")], -1)),
			_cache[5] || (_cache[5] = createBaseVNode("tr", null, [createBaseVNode("td", null, "Picture"), createBaseVNode("td", null, [createBaseVNode("img", {
				src: "https://www.zigbee2mqtt.io/images/devices/BVRF-C001-ZB.png",
				alt: "Beca BVRF-C001-ZB"
			})])], -1))
		])]),
		_cache[9] || (_cache[9] = createBaseVNode("h2", {
			id: "options",
			tabindex: "-1"
		}, [createBaseVNode("a", {
			class: "header-anchor",
			href: "#options"
		}, [createBaseVNode("span", null, "Options")])], -1)),
		createBaseVNode("p", null, [createBaseVNode("em", null, [createVNode(_component_RouteLink, { to: "/guide/configuration/devices-groups.html#specific-device-options" }, {
			default: withCtx(() => [..._cache[7] || (_cache[7] = [createTextVNode("How to use device type specific configuration", -1)])]),
			_: 1
		})])]),
		_cache[10] || (_cache[10] = createStaticVNode("<ul><li><code>time_start</code>: Reply to Tuya-specific time synchronization requests: &quot;1970&quot; - Reply with seconds since 1970/01/01 (recommended, should stop the device from asking), &quot;2000&quot; - Reply with seconds since 2000/01/01 (use if the weekday is wrong with 1970), &quot;off&quot; - Don&#39;t reply (use if replying causes too much traffic). Default for this device: &quot;1970&quot;. The value must be one of <code>1970</code>, <code>2000</code>, <code>off</code></li></ul><h2 id=\"exposes\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#exposes\"><span>Exposes</span></a></h2><h3 id=\"state-binary\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#state-binary\"><span>State (binary)</span></a></h3><p>Turn the thermostat on or off independently of the operating mode. Value can be found in the published state on the <code>state</code> property. It&#39;s not possible to read (<code>/get</code>) this value. To write (<code>/set</code>) a value publish a message to topic <code>zigbee2mqtt/FRIENDLY_NAME/set</code> with payload <code>{&quot;state&quot;: &quot;VALUE&quot;}</code>. If value equals <code>ON</code> state is ON, if <code>OFF</code> OFF.</p><h3 id=\"climate\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#climate\"><span>Climate</span></a></h3><p>This climate device supports the following features: <code>system_mode</code>, <code>fan_mode</code>, <code>current_heating_setpoint</code>, <code>local_temperature</code>.</p><ul><li><code>current_heating_setpoint</code>: Temperature setpoint. To control publish a message to topic <code>zigbee2mqtt/FRIENDLY_NAME/set</code> with payload <code>{&quot;current_heating_setpoint&quot;: VALUE}</code> where <code>VALUE</code> is the °C between <code>16</code> and <code>32</code>. Reading (<code>/get</code>) this attribute is not possible.</li><li><code>local_temperature</code>: Current temperature measured on the device (in °C). Reading (<code>/get</code>) this attribute is not possible.</li><li><code>system_mode</code>: Mode of this device. To control publish a message to topic <code>zigbee2mqtt/FRIENDLY_NAME/set</code> with payload <code>{&quot;system_mode&quot;: &quot;VALUE&quot;}</code> where <code>VALUE</code> is one of: <code>cool</code>, <code>heat</code>, <code>fan_only</code>, <code>dry</code>. Reading (<code>/get</code>) this attribute is not possible.</li></ul><h3 id=\"local-temperature-calibration-numeric\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#local-temperature-calibration-numeric\"><span>Local temperature calibration (numeric)</span></a></h3><p>Temperature sensor calibration. Value can be found in the published state on the <code>local_temperature_calibration</code> property. It&#39;s not possible to read (<code>/get</code>) this value. To write (<code>/set</code>) a value publish a message to topic <code>zigbee2mqtt/FRIENDLY_NAME/set</code> with payload <code>{&quot;local_temperature_calibration&quot;: VALUE}</code>. The minimal value is <code>-9</code> and the maximum value is <code>9</code>. The unit of this value is <code>°C</code>.</p><h3 id=\"child-lock-binary\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#child-lock-binary\"><span>Child lock (binary)</span></a></h3><p>Enables/disables physical input on the device. Value can be found in the published state on the <code>child_lock</code> property. It&#39;s not possible to read (<code>/get</code>) this value. To write (<code>/set</code>) a value publish a message to topic <code>zigbee2mqtt/FRIENDLY_NAME/set</code> with payload <code>{&quot;child_lock&quot;: &quot;VALUE&quot;}</code>. If value equals <code>LOCK</code> child lock is ON, if <code>UNLOCK</code> OFF.</p><h3 id=\"brightness-numeric\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#brightness-numeric\"><span>Brightness (numeric)</span></a></h3><p>Standby display brightness. Value can be found in the published state on the <code>brightness</code> property. It&#39;s not possible to read (<code>/get</code>) this value. To write (<code>/set</code>) a value publish a message to topic <code>zigbee2mqtt/FRIENDLY_NAME/set</code> with payload <code>{&quot;brightness&quot;: VALUE}</code>. The minimal value is <code>0</code> and the maximum value is <code>8</code>.</p>", 13))
	]);
}
var BVRF_C001_ZB_default = /*#__PURE__*/ _plugin_vue_export_helper_default({ name: "BVRF-C001-ZB.md" }, [["render", _sfc_render]]);
export { _pageData, BVRF_C001_ZB_default as default };
