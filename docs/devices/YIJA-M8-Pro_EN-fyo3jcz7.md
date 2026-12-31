---
title: "YIJA YIJA-M8-Pro EN-fyo3jcz7 control via MQTT"
description: "Integrate your YIJA YIJA-M8-Pro EN-fyo3jcz7 via Zigbee2MQTT with whatever smart home infrastructure you are using without the vendor's bridge or gateway."
addedAt: 2026-12-31T16:51:50.119Z
pageClass: device-page
---

<!-- !!!! -->
<!-- ATTENTION: This file is auto-generated through docgen! -->
<!-- You can only edit the "Notes"-Section between the two comment lines "Notes BEGIN" and "Notes END". -->
<!-- Do not use h1 or h2 heading within "## Notes"-Section. -->
<!-- !!!! -->

# YIJA YIJA-M8-Pro EN-fyo3jcz7

|     |     |
|-----|-----|
| Model | YIJA-M8-Pro EN-fyo3jcz7  |
| Vendor  | [YIJA](/supported-devices/#v=YIJA)  |
| Description | 4 gang switch with LCD and radar |
| Exposes | switch (state), countdown, power_on_behavior, mode, name, scene_name, dimmer_name, dimmer_switch, curtain_name, curtain_switch, language, time_display, backlight, radar, temperature_0, condition_0, action |
| Picture | ![YIJA YIJA-M8-Pro EN-fyo3jcz7](https://www.zigbee2mqtt.io/images/devices/YIJA-M8-Pro-EN-fyo3jcz7.png) |



<!-- Notes BEGIN: You can edit here. Add "## Notes" headline if not already present. -->


<!-- Notes END: Do not edit below this line -->



## Options
*[How to use device type specific configuration](../guide/configuration/devices-groups.md#specific-device-options)*

* `time_start`: Reply to Tuya-specific time synchronization requests: "1970" - Reply with seconds since 1970/01/01 (recommended, should stop the device from asking), "2000" - Reply with seconds since 2000/01/01 (use if the weekday is wrong with 1970), "off" - Don't reply (use if replying causes too much traffic). Default for this device: "1970". The value must be one of `1970`, `2000`, `off`


## Exposes

### Switch (l1 endpoint)
The current state of this switch is in the published state under the `state_l1` property (value is `ON` or `OFF`).
To control this switch publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"state_l1": "ON"}`, `{"state_l1": "OFF"}` or `{"state_l1": "TOGGLE"}`.
It's not possible to read (`/get`) this value.

### Countdown (numeric, l1 endpoint)
Toggle the device after a set duration (one time action).
Value can be found in the published state on the `countdown_l1` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"countdown_l1": VALUE}`.
The minimal value is `0` and the maximum value is `43200`.
The unit of this value is `s`.

### Power-on behavior (enum, l1 endpoint)
Controls the behavior when the device is powered on after power loss.
Value can be found in the published state on the `power_on_behavior_l1` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"power_on_behavior_l1": "VALUE"}`.
The possible values are: `off`, `on`, `previous`.

### Mode (enum, l1 endpoint)
Switch 1 mode.
Value can be found in the published state on the `mode_l1` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"mode_l1": "VALUE"}`.
The possible values are: `switch`, `scene`, `dimmer`, `curtain`.

### Name (text, l1 endpoint)
Name for switch 1.
Value can be found in the published state on the `name_l1` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"name_l1": "VALUE"}`.

### Scene name (text, l1 endpoint)
Name for scene 1.
Value can be found in the published state on the `scene_name_l1` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"scene_name_l1": "VALUE"}`.

### Dimmer name (text, l1 endpoint)
Name for dimmer 1.
Value can be found in the published state on the `dimmer_name_l1` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"dimmer_name_l1": "VALUE"}`.

### Dimmer switch (binary, l1 endpoint)
Dimmer 1.
Value can be found in the published state on the `dimmer_switch_l1` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"dimmer_switch_l1": "VALUE"}`.
If value equals `ON` dimmer switch is ON, if `OFF` OFF.

### Curtain name (text, l1 endpoint)
Name for curtain 1.
Value can be found in the published state on the `curtain_name_l1` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"curtain_name_l1": "VALUE"}`.

### Curtain switch (binary, l1 endpoint)
Curtain 1.
Value can be found in the published state on the `curtain_switch_l1` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"curtain_switch_l1": "VALUE"}`.
If value equals `ON` curtain switch is ON, if `OFF` OFF.

### Switch (l2 endpoint)
The current state of this switch is in the published state under the `state_l2` property (value is `ON` or `OFF`).
To control this switch publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"state_l2": "ON"}`, `{"state_l2": "OFF"}` or `{"state_l2": "TOGGLE"}`.
It's not possible to read (`/get`) this value.

### Countdown (numeric, l2 endpoint)
Toggle the device after a set duration (one time action).
Value can be found in the published state on the `countdown_l2` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"countdown_l2": VALUE}`.
The minimal value is `0` and the maximum value is `43200`.
The unit of this value is `s`.

### Power-on behavior (enum, l2 endpoint)
Controls the behavior when the device is powered on after power loss.
Value can be found in the published state on the `power_on_behavior_l2` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"power_on_behavior_l2": "VALUE"}`.
The possible values are: `off`, `on`, `previous`.

### Mode (enum, l2 endpoint)
Switch 2 mode.
Value can be found in the published state on the `mode_l2` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"mode_l2": "VALUE"}`.
The possible values are: `switch`, `scene`, `dimmer`, `curtain`.

### Name (text, l2 endpoint)
Name for switch 2.
Value can be found in the published state on the `name_l2` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"name_l2": "VALUE"}`.

### Scene name (text, l2 endpoint)
Name for scene 2.
Value can be found in the published state on the `scene_name_l2` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"scene_name_l2": "VALUE"}`.

### Dimmer name (text, l2 endpoint)
Name for dimmer 2.
Value can be found in the published state on the `dimmer_name_l2` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"dimmer_name_l2": "VALUE"}`.

### Dimmer switch (binary, l2 endpoint)
Dimmer 2.
Value can be found in the published state on the `dimmer_switch_l2` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"dimmer_switch_l2": "VALUE"}`.
If value equals `ON` dimmer switch is ON, if `OFF` OFF.

### Curtain name (text, l2 endpoint)
Name for curtain 2.
Value can be found in the published state on the `curtain_name_l2` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"curtain_name_l2": "VALUE"}`.

### Curtain switch (binary, l2 endpoint)
Curtain 2.
Value can be found in the published state on the `curtain_switch_l2` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"curtain_switch_l2": "VALUE"}`.
If value equals `ON` curtain switch is ON, if `OFF` OFF.

### Switch (l3 endpoint)
The current state of this switch is in the published state under the `state_l3` property (value is `ON` or `OFF`).
To control this switch publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"state_l3": "ON"}`, `{"state_l3": "OFF"}` or `{"state_l3": "TOGGLE"}`.
It's not possible to read (`/get`) this value.

### Countdown (numeric, l3 endpoint)
Toggle the device after a set duration (one time action).
Value can be found in the published state on the `countdown_l3` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"countdown_l3": VALUE}`.
The minimal value is `0` and the maximum value is `43200`.
The unit of this value is `s`.

### Power-on behavior (enum, l3 endpoint)
Controls the behavior when the device is powered on after power loss.
Value can be found in the published state on the `power_on_behavior_l3` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"power_on_behavior_l3": "VALUE"}`.
The possible values are: `off`, `on`, `previous`.

### Mode (enum, l3 endpoint)
Switch 3 mode.
Value can be found in the published state on the `mode_l3` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"mode_l3": "VALUE"}`.
The possible values are: `switch`, `scene`, `dimmer`, `curtain`.

### Name (text, l3 endpoint)
Name for switch 3.
Value can be found in the published state on the `name_l3` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"name_l3": "VALUE"}`.

### Scene name (text, l3 endpoint)
Name for scene 3.
Value can be found in the published state on the `scene_name_l3` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"scene_name_l3": "VALUE"}`.

### Dimmer name (text, l3 endpoint)
Name for dimmer 3.
Value can be found in the published state on the `dimmer_name_l3` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"dimmer_name_l3": "VALUE"}`.

### Dimmer switch (binary, l3 endpoint)
Dimmer 3.
Value can be found in the published state on the `dimmer_switch_l3` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"dimmer_switch_l3": "VALUE"}`.
If value equals `ON` dimmer switch is ON, if `OFF` OFF.

### Curtain name (text, l3 endpoint)
Name for curtain 3.
Value can be found in the published state on the `curtain_name_l3` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"curtain_name_l3": "VALUE"}`.

### Curtain switch (binary, l3 endpoint)
Curtain 3.
Value can be found in the published state on the `curtain_switch_l3` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"curtain_switch_l3": "VALUE"}`.
If value equals `ON` curtain switch is ON, if `OFF` OFF.

### Switch (l4 endpoint)
The current state of this switch is in the published state under the `state_l4` property (value is `ON` or `OFF`).
To control this switch publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"state_l4": "ON"}`, `{"state_l4": "OFF"}` or `{"state_l4": "TOGGLE"}`.
It's not possible to read (`/get`) this value.

### Countdown (numeric, l4 endpoint)
Toggle the device after a set duration (one time action).
Value can be found in the published state on the `countdown_l4` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"countdown_l4": VALUE}`.
The minimal value is `0` and the maximum value is `43200`.
The unit of this value is `s`.

### Power-on behavior (enum, l4 endpoint)
Controls the behavior when the device is powered on after power loss.
Value can be found in the published state on the `power_on_behavior_l4` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"power_on_behavior_l4": "VALUE"}`.
The possible values are: `off`, `on`, `previous`.

### Mode (enum, l4 endpoint)
Switch 4 mode.
Value can be found in the published state on the `mode_l4` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"mode_l4": "VALUE"}`.
The possible values are: `switch`, `scene`, `dimmer`, `curtain`.

### Name (text, l4 endpoint)
Name for switch 4.
Value can be found in the published state on the `name_l4` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"name_l4": "VALUE"}`.

### Scene name (text, l4 endpoint)
Name for scene 4.
Value can be found in the published state on the `scene_name_l4` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"scene_name_l4": "VALUE"}`.

### Dimmer name (text, l4 endpoint)
Name for dimmer 4.
Value can be found in the published state on the `dimmer_name_l4` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"dimmer_name_l4": "VALUE"}`.

### Dimmer switch (binary, l4 endpoint)
Dimmer 4.
Value can be found in the published state on the `dimmer_switch_l4` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"dimmer_switch_l4": "VALUE"}`.
If value equals `ON` dimmer switch is ON, if `OFF` OFF.

### Curtain name (text, l4 endpoint)
Name for curtain 4.
Value can be found in the published state on the `curtain_name_l4` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"curtain_name_l4": "VALUE"}`.

### Curtain switch (binary, l4 endpoint)
Curtain 4.
Value can be found in the published state on the `curtain_switch_l4` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"curtain_switch_l4": "VALUE"}`.
If value equals `ON` curtain switch is ON, if `OFF` OFF.

### Power-on behavior (enum)
Power-on behavior for all switches.
Value can be found in the published state on the `power_on_behavior` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"power_on_behavior": "VALUE"}`.
The possible values are: `off`, `on`, `previous`.

### Language (enum)
Display language.
Value can be found in the published state on the `language` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"language": "VALUE"}`.
The possible values are: `english`, `french`, `spanish`, `portuguese`, `russian`, `lithuanian`.

### Time display (binary)
Show the time.
Value can be found in the published state on the `time_display` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"time_display": "VALUE"}`.
If value equals `ON` time display is ON, if `OFF` OFF.

### Backlight (binary)
Backlight.
Value can be found in the published state on the `backlight` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"backlight": "VALUE"}`.
If value equals `ON` backlight is ON, if `OFF` OFF.

### Radar (binary)
Radar.
Value can be found in the published state on the `radar` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"radar": "VALUE"}`.
If value equals `ON` radar is ON, if `OFF` OFF.

### Temperature 0 (numeric)
Temperature to display.
Value can be found in the published state on the `temperature_0` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"temperature_0": VALUE}`.
The minimal value is `-65` and the maximum value is `99`.
The unit of this value is `°C`.

### Condition 0 (enum)
Weather condition to display.
Value can be found in the published state on the `condition_0` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"condition_0": "VALUE"}`.
The possible values are: `sunny`, `heavy_rain`, `sand`, `light_snow`, `snow`, `rainstorm`, `shower`, `dust`, `rain`, `sleet`, `ice`, `light_rain`, `clear`, `fog`, `heavy_snow`, `hail`, `partly_cloudy`, `moderate_snow`, `overcast`, `haze`, `cloudy`, `storm`.

### Action (enum)
Triggered action (e.g. a button click).
Value can be found in the published state on the `action` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The possible values are: `scene_1`, `scene_2`, `scene_3`, `scene_4`, `group_1`, `group_2`, `group_3`, `group_4`, `group_5`, `group_6`, `group_7`, `group_8`, `group_9`.

