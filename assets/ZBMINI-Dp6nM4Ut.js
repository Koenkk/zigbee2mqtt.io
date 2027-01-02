import { I as withCtx, M as openBlock, P as resolveComponent, _ as createTextVNode, f as createBaseVNode, g as createStaticVNode, h as createElementBlock, t as _plugin_vue_export_helper_default, v as createVNode } from "./app-CrqmFKXX.js";
// docs/devices/ZBMINI.md
var _pageData = JSON.parse("{\"path\":\"/devices/ZBMINI.html\",\"title\":\"SONOFF ZBMINI control via MQTT\",\"lang\":\"en-US\",\"frontmatter\":{\"pageClass\":\"device-page\",\"title\":\"SONOFF ZBMINI control via MQTT\",\"description\":\"Integrate your SONOFF ZBMINI via Zigbee2MQTT with whatever smart home infrastructure you are using without the vendor's bridge or gateway.\",\"addedAt\":\"2020-12-01T19:02:25.000Z\"},\"filePathRelative\":\"devices/ZBMINI.md\"}");
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
	const _component_RouteLink = resolveComponent("RouteLink");
	return openBlock(), createElementBlock("div", null, [
		_cache[9] || (_cache[9] = createBaseVNode("h1", {
			id: "sonoff-zbmini",
			tabindex: "-1"
		}, [createBaseVNode("a", {
			class: "header-anchor",
			href: "#sonoff-zbmini"
		}, [createBaseVNode("span", null, "SONOFF ZBMINI")])], -1)),
		createBaseVNode("table", null, [_cache[7] || (_cache[7] = createBaseVNode("thead", null, [createBaseVNode("tr", null, [createBaseVNode("th"), createBaseVNode("th")])], -1)), createBaseVNode("tbody", null, [
			_cache[2] || (_cache[2] = createBaseVNode("tr", null, [createBaseVNode("td", null, "Model"), createBaseVNode("td", null, "ZBMINI")], -1)),
			createBaseVNode("tr", null, [_cache[1] || (_cache[1] = createBaseVNode("td", null, "Vendor", -1)), createBaseVNode("td", null, [createVNode(_component_RouteLink, { to: "/supported-devices/#v=SONOFF" }, {
				default: withCtx(() => [..._cache[0] || (_cache[0] = [createTextVNode("SONOFF", -1)])]),
				_: 1
			})])]),
			_cache[3] || (_cache[3] = createBaseVNode("tr", null, [createBaseVNode("td", null, "Description"), createBaseVNode("td", null, "Zigbee two way smart switch")], -1)),
			_cache[4] || (_cache[4] = createBaseVNode("tr", null, [createBaseVNode("td", null, "Exposes"), createBaseVNode("td", null, "switch (state)")], -1)),
			_cache[5] || (_cache[5] = createBaseVNode("tr", null, [createBaseVNode("td", null, "Power consumption"), createBaseVNode("td", null, [createBaseVNode("a", {
				href: "https://library.powercalc.nl/profiles/sonoff/zbmini",
				target: "_blank",
				rel: "noopener noreferrer"
			}, "View power profile on Powercalc")])], -1)),
			_cache[6] || (_cache[6] = createBaseVNode("tr", null, [createBaseVNode("td", null, "Picture"), createBaseVNode("td", null, [createBaseVNode("img", {
				src: "https://www.zigbee2mqtt.io/images/devices/ZBMINI.png",
				alt: "SONOFF ZBMINI"
			})])], -1))
		])]),
		_cache[10] || (_cache[10] = createStaticVNode("<h2 id=\"notes\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#notes\"><span>Notes</span></a></h2><h3 id=\"pairing-the-device\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#pairing-the-device\"><span>Pairing the Device</span></a></h3><p>To manually pair the device, press and hold the pairing button for approximately 5 seconds until the Zigbee LED indicator starts flashing, then release the button.</p><p>Be aware that the device also enters pairing mode automatically after a power cycle. Therefore, whenever power is restored, make sure pairing mode is active.</p><h3 id=\"device-stuck-after-coordinator-change\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#device-stuck-after-coordinator-change\"><span>Device Stuck After Coordinator Change</span></a></h3><p>When switching Zigbee coordinators, the device may enter an error state—indicated by a slow blinking light (approximately one flash per second). To resolve this, power off the device for at least 10 seconds. Upon powering it back on, the device will automatically enter pairing mode.</p><h3 id=\"re-pairing-with-a-hue-dimmer-remote\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#re-pairing-with-a-hue-dimmer-remote\"><span>Re-pairing with a Hue Dimmer Remote</span></a></h3><p>If the ZBMINI is not easily accessible (e.g. mounted inside a wall box), it can be reset or re-paired using a Hue dimmer switch. For detailed instructions, refer to the <a href=\"https://www.zigbee2mqtt.io/devices/324131092621.html#using-the-dimmer-to-reset-other-zigbee-devices\" target=\"_blank\" rel=\"noopener noreferrer\">Hue dimmer reset guide</a>.</p><h2 id=\"options\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#options\"><span>Options</span></a></h2>", 9)),
		createBaseVNode("p", null, [createBaseVNode("em", null, [createVNode(_component_RouteLink, { to: "/guide/configuration/devices-groups.html#specific-device-options" }, {
			default: withCtx(() => [..._cache[8] || (_cache[8] = [createTextVNode("How to use device type specific configuration", -1)])]),
			_: 1
		})])]),
		_cache[11] || (_cache[11] = createStaticVNode("<ul><li><code>state_action</code>: State actions will also be published as &#39;action&#39; when true (default false). The value must be <code>true</code> or <code>false</code></li></ul><h2 id=\"exposes\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#exposes\"><span>Exposes</span></a></h2><h3 id=\"switch\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#switch\"><span>Switch</span></a></h3><p>The current state of this switch is in the published state under the <code>state</code> property (value is <code>ON</code> or <code>OFF</code>). To control this switch publish a message to topic <code>zigbee2mqtt/FRIENDLY_NAME/set</code> with payload <code>{&quot;state&quot;: &quot;ON&quot;}</code>, <code>{&quot;state&quot;: &quot;OFF&quot;}</code> or <code>{&quot;state&quot;: &quot;TOGGLE&quot;}</code>. To read the current state of this switch publish a message to topic <code>zigbee2mqtt/FRIENDLY_NAME/get</code> with payload <code>{&quot;state&quot;: &quot;&quot;}</code>.</p><h4 id=\"on-with-timed-off\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#on-with-timed-off\"><span>On with timed off</span></a></h4><p>When setting the state to ON, it might be possible to specify an automatic shutoff after a certain amount of time. To do this add an additional property <code>on_time</code> to the payload which is the time in seconds the state should remain on. Additionally an <code>off_wait_time</code> property can be added to the payload to specify the cooldown time in seconds when the switch will not answer to other on with timed off commands. Support depends on the switch firmware. Some devices might require both <code>on_time</code> and <code>off_wait_time</code> to work Examples : <code>{&quot;state&quot; : &quot;ON&quot;, &quot;on_time&quot;: 300}</code>, <code>{&quot;state&quot; : &quot;ON&quot;, &quot;on_time&quot;: 300, &quot;off_wait_time&quot;: 120}</code>.</p>", 6))
	]);
}
var ZBMINI_default = /*#__PURE__*/ _plugin_vue_export_helper_default({ name: "ZBMINI.md" }, [["render", _sfc_render]]);
export { _pageData, ZBMINI_default as default };
