---
title: "HOBEIAN C1-GEN1 control via MQTT"
description: "Integrate your HOBEIAN C1-GEN1 via Zigbee2MQTT with whatever smart home infrastructure you are using without the vendor's bridge or gateway."
addedAt: 2026-12-30T13:35:36
pageClass: device-page
---

<!-- !!!! -->
<!-- ATTENTION: This file is auto-generated through docgen! -->
<!-- You can only edit the "Notes"-Section between the two comment lines "Notes BEGIN" and "Notes END". -->
<!-- Do not use h1 or h2 heading within "## Notes"-Section. -->
<!-- !!!! -->

# HOBEIAN C1-GEN1

|     |     |
|-----|-----|
| Model | C1-GEN1  |
| Vendor  | [HOBEIAN](/supported-devices/#v=HOBEIAN)  |
| Description | C1 Gen1 relay |
| Exposes | switch (state), input_mode, power_on_behavior, return_web |
| Picture | ![HOBEIAN C1-GEN1](https://www.zigbee2mqtt.io/images/devices/C1-GEN1.png) |



<!-- Notes BEGIN: You can edit here. Add "## Notes" headline if not already present. -->
## Notes

### Pairing

Run the Zigbee firmware and enable **Permit join** in Zigbee2MQTT. A device without a network starts searching automatically. The LED flashes three times quickly, pauses for one second and repeats until the device joins.

To clear a previous Zigbee pairing, hold the setup button for 3 seconds while the Zigbee firmware is running. The device leaves its network and starts searching again.

### Setup button and relay

Press the setup button (GPIO2) once to toggle the relay. The input mode only affects the external input (GPIO12). After pairing, the LED normally follows the relay and lights up while the button is pressed.

To control the relay over MQTT, publish `{"state":"ON"}`, `{"state":"OFF"}` or `{"state":"TOGGLE"}` to `zigbee2mqtt/FRIENDLY_NAME/set`. Replace `FRIENDLY_NAME` with the device name. Leave retain disabled for commands. Send configuration changes to an individual device.

### External input and startup behavior

| Firmware value | MQTT value | Action |
| --- | --- | --- |
| 0 | `momentary` | Toggle the relay on each button press. |
| 1 | `follow` | Match the wall switch position. |
| 2 | `edge` | Toggle the relay whenever the wall switch changes position. |
| 3 | `button_detached` | Detach the push button from the relay. |
| 4 | `button_activation` | Turn the relay on when the button is pressed. |
| 5 | `switch_detached` | Detach the wall switch from the relay. |
| 6 | `switch_activation` | Turn the relay on when the wall switch is activated. |

The `follow` startup option requires wall switch mode 1, 2, 5 or 6. Switching to a push-button mode changes `follow` startup behavior to `previous`.

For example, publish `{"input_mode":"follow"}` first. Once the device reports the new mode, send `{"power_on_behavior":"follow"}` to match the wall switch position at startup. Use `{"power_on_behavior":"previous"}` to restore the last relay state instead.

### Return to Web firmware

Use this only if the other OTA slot contains Web firmware. Press the setup button five times quickly or publish `{"return_web":"RETURN"}` to `zigbee2mqtt/FRIENDLY_NAME/set`. The device reboots and goes offline in Zigbee2MQTT. With Zigbee still installed in the other slot, press the setup button five times quickly in Web mode to return to Zigbee.
<!-- Notes END: Do not edit below this line -->



## Options
*[How to use device type specific configuration](../guide/configuration/devices-groups.md#specific-device-options)*

* `state_action`: State actions will also be published as 'action' when true (default false). The value must be `true` or `false`


## Exposes

### Switch 
The current state of this switch is in the published state under the `state` property (value is `ON` or `OFF`).
To control this switch publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"state": "ON"}`, `{"state": "OFF"}` or `{"state": "TOGGLE"}`.
To read the current state of this switch publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"state": ""}`.

#### On with timed off
When setting the state to ON, it might be possible to specify an automatic shutoff after a certain amount of time. To do this add an additional property `on_time` to the payload which is the time in seconds the state should remain on.
Additionally an `off_wait_time` property can be added to the payload to specify the cooldown time in seconds when the switch will not answer to other on with timed off commands.
Support depends on the switch firmware. Some devices might require both `on_time` and `off_wait_time` to work
Examples : `{"state" : "ON", "on_time": 300}`, `{"state" : "ON", "on_time": 300, "off_wait_time": 120}`.

### Input mode (enum)
External switch or button mode (GPIO12).
Value can be found in the published state on the `input_mode` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"input_mode": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"input_mode": NEW_VALUE}`.
The possible values are: `momentary`, `follow`, `edge`, `button_detached`, `button_activation`, `switch_detached`, `switch_activation`.

### Power-on behavior (enum)
Relay state at startup. Follow requires a wall switch..
Value can be found in the published state on the `power_on_behavior` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"power_on_behavior": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"power_on_behavior": NEW_VALUE}`.
The possible values are: `off`, `on`, `follow`, `previous`.

### Return web (enum)
Reboot into Web firmware. Zigbee will go offline..
Value will **not** be published in the state.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"return_web": NEW_VALUE}`.
The possible values are: `RETURN`.

