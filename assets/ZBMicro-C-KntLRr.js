import { I as withCtx, M as openBlock, P as resolveComponent, _ as createTextVNode, f as createBaseVNode, g as createStaticVNode, h as createElementBlock, t as _plugin_vue_export_helper_default, v as createVNode } from "./app-CrqmFKXX.js";
// docs/devices/ZBMicro.md
var _pageData = JSON.parse("{\"path\":\"/devices/ZBMicro.html\",\"title\":\"SONOFF ZBMicro control via MQTT\",\"lang\":\"en-US\",\"frontmatter\":{\"pageClass\":\"device-page\",\"title\":\"SONOFF ZBMicro control via MQTT\",\"description\":\"Integrate your SONOFF ZBMicro via Zigbee2MQTT with whatever smart home infrastructure you are using without the vendor's bridge or gateway.\",\"addedAt\":\"2024-04-29T19:24:38.000Z\"},\"filePathRelative\":\"devices/ZBMicro.md\"}");
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
	const _component_RouteLink = resolveComponent("RouteLink");
	return openBlock(), createElementBlock("div", null, [
		_cache[12] || (_cache[12] = createBaseVNode("h1", {
			id: "sonoff-zbmicro",
			tabindex: "-1"
		}, [createBaseVNode("a", {
			class: "header-anchor",
			href: "#sonoff-zbmicro"
		}, [createBaseVNode("span", null, "SONOFF ZBMicro")])], -1)),
		createBaseVNode("table", null, [_cache[7] || (_cache[7] = createBaseVNode("thead", null, [createBaseVNode("tr", null, [createBaseVNode("th"), createBaseVNode("th")])], -1)), createBaseVNode("tbody", null, [
			_cache[2] || (_cache[2] = createBaseVNode("tr", null, [createBaseVNode("td", null, "Model"), createBaseVNode("td", null, "ZBMicro")], -1)),
			createBaseVNode("tr", null, [_cache[1] || (_cache[1] = createBaseVNode("td", null, "Vendor", -1)), createBaseVNode("td", null, [createVNode(_component_RouteLink, { to: "/supported-devices/#v=SONOFF" }, {
				default: withCtx(() => [..._cache[0] || (_cache[0] = [createTextVNode("SONOFF", -1)])]),
				_: 1
			})])]),
			_cache[3] || (_cache[3] = createBaseVNode("tr", null, [createBaseVNode("td", null, "Description"), createBaseVNode("td", null, "Zigbee USB repeater plug")], -1)),
			_cache[4] || (_cache[4] = createBaseVNode("tr", null, [createBaseVNode("td", null, "Exposes"), createBaseVNode("td", null, "switch (state), power_on_behavior, rf_turbo_mode, inching_control_set")], -1)),
			_cache[5] || (_cache[5] = createBaseVNode("tr", null, [createBaseVNode("td", null, "Power consumption"), createBaseVNode("td", null, [createBaseVNode("a", {
				href: "https://library.powercalc.nl/profiles/sonoff/zbmicro",
				target: "_blank",
				rel: "noopener noreferrer"
			}, "View power profile on Powercalc")])], -1)),
			_cache[6] || (_cache[6] = createBaseVNode("tr", null, [createBaseVNode("td", null, "Picture"), createBaseVNode("td", null, [createBaseVNode("img", {
				src: "https://www.zigbee2mqtt.io/images/devices/ZBMicro.png",
				alt: "SONOFF ZBMicro"
			})])], -1))
		])]),
		_cache[13] || (_cache[13] = createStaticVNode("<h2 id=\"notes\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#notes\"><span>Notes</span></a></h2><h3 id=\"information\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#information\"><span>Information</span></a></h3><ul><li><a href=\"https://help.sonoff.tech/docs/zbmicro\" target=\"_blank\" rel=\"noopener noreferrer\">SONOFF knowledge center</a></li><li>Device is a Zigbee router</li></ul><h3 id=\"pairing\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#pairing\"><span>Pairing</span></a></h3><p><strong>Press and hold the button for 5s</strong> to factory reset the device and start pairing.<br> The green network indicator will slowly flash until it connects.</p><h3 id=\"issues\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#issues\"><span>Issues</span></a></h3><h4 id=\"network-spam\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#network-spam\"><span>Network spam</span></a></h4><p>The device does not automatically clear stale entries from its routing table.<br> As a result, it might broadcast unnecessary <em>Network address requests</em>.<br> This happens when you remove one of its children without notifying it (e.g. <em>force-remove</em>).<br><strong>Factory reset the device</strong> to solve the issue.</p><h2 id=\"ota-updates\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#ota-updates\"><span>OTA updates</span></a></h2>", 9)),
		createBaseVNode("p", null, [
			_cache[9] || (_cache[9] = createTextVNode("This device supports OTA updates, for more information see ", -1)),
			createVNode(_component_RouteLink, { to: "/guide/usage/ota_updates.html" }, {
				default: withCtx(() => [..._cache[8] || (_cache[8] = [createTextVNode("OTA updates", -1)])]),
				_: 1
			}),
			_cache[10] || (_cache[10] = createTextVNode(".", -1))
		]),
		_cache[14] || (_cache[14] = createBaseVNode("h2", {
			id: "options",
			tabindex: "-1"
		}, [createBaseVNode("a", {
			class: "header-anchor",
			href: "#options"
		}, [createBaseVNode("span", null, "Options")])], -1)),
		createBaseVNode("p", null, [createBaseVNode("em", null, [createVNode(_component_RouteLink, { to: "/guide/configuration/devices-groups.html#specific-device-options" }, {
			default: withCtx(() => [..._cache[11] || (_cache[11] = [createTextVNode("How to use device type specific configuration", -1)])]),
			_: 1
		})])]),
		_cache[15] || (_cache[15] = createStaticVNode("<ul><li><code>state_action</code>: State actions will also be published as &#39;action&#39; when true (default false). The value must be <code>true</code> or <code>false</code></li></ul><h2 id=\"exposes\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#exposes\"><span>Exposes</span></a></h2><h3 id=\"switch\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#switch\"><span>Switch</span></a></h3><p>The current state of this switch is in the published state under the <code>state</code> property (value is <code>ON</code> or <code>OFF</code>). To control this switch publish a message to topic <code>zigbee2mqtt/FRIENDLY_NAME/set</code> with payload <code>{&quot;state&quot;: &quot;ON&quot;}</code>, <code>{&quot;state&quot;: &quot;OFF&quot;}</code> or <code>{&quot;state&quot;: &quot;TOGGLE&quot;}</code>. To read the current state of this switch publish a message to topic <code>zigbee2mqtt/FRIENDLY_NAME/get</code> with payload <code>{&quot;state&quot;: &quot;&quot;}</code>.</p><h4 id=\"on-with-timed-off\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#on-with-timed-off\"><span>On with timed off</span></a></h4><p>When setting the state to ON, it might be possible to specify an automatic shutoff after a certain amount of time. To do this add an additional property <code>on_time</code> to the payload which is the time in seconds the state should remain on. Additionally an <code>off_wait_time</code> property can be added to the payload to specify the cooldown time in seconds when the switch will not answer to other on with timed off commands. Support depends on the switch firmware. Some devices might require both <code>on_time</code> and <code>off_wait_time</code> to work Examples : <code>{&quot;state&quot; : &quot;ON&quot;, &quot;on_time&quot;: 300}</code>, <code>{&quot;state&quot; : &quot;ON&quot;, &quot;on_time&quot;: 300, &quot;off_wait_time&quot;: 120}</code>.</p><h3 id=\"power-on-behavior-enum\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#power-on-behavior-enum\"><span>Power-on behavior (enum)</span></a></h3><p>Controls the behavior when the device is powered on after power loss. Value can be found in the published state on the <code>power_on_behavior</code> property. To read (<code>/get</code>) the value publish a message to topic <code>zigbee2mqtt/FRIENDLY_NAME/get</code> with payload <code>{&quot;power_on_behavior&quot;: &quot;&quot;}</code>. To write (<code>/set</code>) a value publish a message to topic <code>zigbee2mqtt/FRIENDLY_NAME/set</code> with payload <code>{&quot;power_on_behavior&quot;: &quot;VALUE&quot;}</code>. The possible values are: <code>off</code>, <code>on</code>, <code>toggle</code>, <code>previous</code>.</p><h3 id=\"rf-turbo-mode-binary\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#rf-turbo-mode-binary\"><span>Rf turbo mode (binary)</span></a></h3><p>Enable/disable Radio power turbo mode. Value can be found in the published state on the <code>rf_turbo_mode</code> property. To read (<code>/get</code>) the value publish a message to topic <code>zigbee2mqtt/FRIENDLY_NAME/get</code> with payload <code>{&quot;rf_turbo_mode&quot;: &quot;&quot;}</code>. To write (<code>/set</code>) a value publish a message to topic <code>zigbee2mqtt/FRIENDLY_NAME/set</code> with payload <code>{&quot;rf_turbo_mode&quot;: VALUE}</code>. If value equals <code>true</code> rf turbo mode is ON, if <code>false</code> OFF.</p><h3 id=\"inching-control-set-composite\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#inching-control-set-composite\"><span>Inching control set (composite)</span></a></h3><p>Device Inching function Settings. The device will automatically turn off (turn on) after each turn on (turn off) for a specified period of time.. Can be set by publishing to <code>zigbee2mqtt/FRIENDLY_NAME/set</code> with payload <code>{&quot;inching_control_set&quot;: {&quot;inching_control&quot;: &quot;VALUE&quot;, &quot;inching_time&quot;: VALUE, &quot;inching_mode&quot;: &quot;VALUE&quot;}}</code></p><ul><li><code>inching_control</code> (binary): Enable/disable inching function. allowed values: <code>ENABLE</code> or <code>DISABLE</code></li><li><code>inching_time</code> (numeric): Delay time for executing a inching action. min value is 0.5, max value is 3599.5, unit is seconds</li><li><code>inching_mode</code> (binary): Set inching off or inching on mode. OFF: turn off automatically after each turn on. ON: turn on automatically after each turn off. Defaults to ON when omitted. allowed values: <code>ON</code> or <code>OFF</code></li></ul>", 13))
	]);
}
var ZBMicro_default = /*#__PURE__*/ _plugin_vue_export_helper_default({ name: "ZBMicro.md" }, [["render", _sfc_render]]);
export { _pageData, ZBMicro_default as default };
