---
title: "Oz Smart Things MG-AU06ZLPV01-NoMeter control via MQTT"
description: "Integrate your Oz Smart Things MG-AU06ZLPV01-NoMeter via Zigbee2MQTT with whatever smart home infrastructure you are using without the vendor's bridge or gateway."
addedAt: 2026-12-31T16:51:18.027Z
pageClass: device-page
---

<!-- !!!! -->
<!-- ATTENTION: This file is auto-generated through docgen! -->
<!-- You can only edit the "Notes"-Section between the two comment lines "Notes BEGIN" and "Notes END". -->
<!-- Do not use h1 or h2 heading within "## Notes"-Section. -->
<!-- !!!! -->

# Oz Smart Things MG-AU06ZLPV01-NoMeter

|     |     |
|-----|-----|
| Model | MG-AU06ZLPV01-NoMeter  |
| Vendor  | [Oz Smart Things](/supported-devices/#v=Oz%20Smart%20Things)  |
| Description | 6 gang light switch |
| Exposes | switch (state), backlight_switch, l1_on_color, l1_on_brightness, l1_off_color, l1_off_brightness, l2_on_color, l2_on_brightness, l2_off_color, l2_off_brightness, l3_on_color, l3_on_brightness, l3_off_color, l3_off_brightness, l4_on_color, l4_on_brightness, l4_off_color, l4_off_brightness, l5_on_color, l5_on_brightness, l5_off_color, l5_off_brightness, l6_on_color, l6_on_brightness, l6_off_color, l6_off_brightness |
| Picture | ![Oz Smart Things MG-AU06ZLPV01-NoMeter](https://www.zigbee2mqtt.io/images/devices/MG-AU06ZLPV01-NoMeter.png) |



<!-- Notes BEGIN: You can edit here. Add "## Notes" headline if not already present. -->


<!-- Notes END: Do not edit below this line -->



## Options
*[How to use device type specific configuration](../guide/configuration/devices-groups.md#specific-device-options)*

* `time_start`: Reply to Tuya-specific time synchronization requests: "1970" - Reply with seconds since 1970/01/01 (recommended, should stop the device from asking), "2000" - Reply with seconds since 2000/01/01 (use if the weekday is wrong with 1970), "off" - Don't reply (use if replying causes too much traffic). Default for this device: "off". The value must be one of `1970`, `2000`, `off`


## Exposes

### Switch (l1 endpoint)
The current state of this switch is in the published state under the `state_l1` property (value is `ON` or `OFF`).
To control this switch publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"state_l1": "ON"}`, `{"state_l1": "OFF"}` or `{"state_l1": "TOGGLE"}`.
It's not possible to read (`/get`) this value.

### Switch (l2 endpoint)
The current state of this switch is in the published state under the `state_l2` property (value is `ON` or `OFF`).
To control this switch publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"state_l2": "ON"}`, `{"state_l2": "OFF"}` or `{"state_l2": "TOGGLE"}`.
It's not possible to read (`/get`) this value.

### Switch (l3 endpoint)
The current state of this switch is in the published state under the `state_l3` property (value is `ON` or `OFF`).
To control this switch publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"state_l3": "ON"}`, `{"state_l3": "OFF"}` or `{"state_l3": "TOGGLE"}`.
It's not possible to read (`/get`) this value.

### Switch (l4 endpoint)
The current state of this switch is in the published state under the `state_l4` property (value is `ON` or `OFF`).
To control this switch publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"state_l4": "ON"}`, `{"state_l4": "OFF"}` or `{"state_l4": "TOGGLE"}`.
It's not possible to read (`/get`) this value.

### Switch (l5 endpoint)
The current state of this switch is in the published state under the `state_l5` property (value is `ON` or `OFF`).
To control this switch publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"state_l5": "ON"}`, `{"state_l5": "OFF"}` or `{"state_l5": "TOGGLE"}`.
It's not possible to read (`/get`) this value.

### Switch (l6 endpoint)
The current state of this switch is in the published state under the `state_l6` property (value is `ON` or `OFF`).
To control this switch publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"state_l6": "ON"}`, `{"state_l6": "OFF"}` or `{"state_l6": "TOGGLE"}`.
It's not possible to read (`/get`) this value.

### Backlight switch (binary)
Turns the backlight on or off.
Value can be found in the published state on the `backlight_switch` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"backlight_switch": "VALUE"}`.
If value equals `ON` backlight switch is ON, if `OFF` OFF.

### L1 on color (enum)
Gang 1 ON LED colour.
Value can be found in the published state on the `l1_on_color` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"l1_on_color": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"l1_on_color": "VALUE"}`.
The possible values are: `red`, `orange`, `yellow`, `green`, `blue`, `indigo`, `violet`, `white`, `magenta`, `cyan`.

### L1 on brightness (numeric)
Gang 1 ON LED brightness.
Value can be found in the published state on the `l1_on_brightness` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"l1_on_brightness": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"l1_on_brightness": VALUE}`.
The minimal value is `0` and the maximum value is `100`.

### L1 off color (enum)
Gang 1 OFF LED colour.
Value can be found in the published state on the `l1_off_color` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"l1_off_color": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"l1_off_color": "VALUE"}`.
The possible values are: `red`, `orange`, `yellow`, `green`, `blue`, `indigo`, `violet`, `white`, `magenta`, `cyan`.

### L1 off brightness (numeric)
Gang 1 OFF LED brightness.
Value can be found in the published state on the `l1_off_brightness` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"l1_off_brightness": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"l1_off_brightness": VALUE}`.
The minimal value is `0` and the maximum value is `100`.

### L2 on color (enum)
Gang 2 ON LED colour.
Value can be found in the published state on the `l2_on_color` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"l2_on_color": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"l2_on_color": "VALUE"}`.
The possible values are: `red`, `orange`, `yellow`, `green`, `blue`, `indigo`, `violet`, `white`, `magenta`, `cyan`.

### L2 on brightness (numeric)
Gang 2 ON LED brightness.
Value can be found in the published state on the `l2_on_brightness` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"l2_on_brightness": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"l2_on_brightness": VALUE}`.
The minimal value is `0` and the maximum value is `100`.

### L2 off color (enum)
Gang 2 OFF LED colour.
Value can be found in the published state on the `l2_off_color` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"l2_off_color": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"l2_off_color": "VALUE"}`.
The possible values are: `red`, `orange`, `yellow`, `green`, `blue`, `indigo`, `violet`, `white`, `magenta`, `cyan`.

### L2 off brightness (numeric)
Gang 2 OFF LED brightness.
Value can be found in the published state on the `l2_off_brightness` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"l2_off_brightness": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"l2_off_brightness": VALUE}`.
The minimal value is `0` and the maximum value is `100`.

### L3 on color (enum)
Gang 3 ON LED colour.
Value can be found in the published state on the `l3_on_color` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"l3_on_color": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"l3_on_color": "VALUE"}`.
The possible values are: `red`, `orange`, `yellow`, `green`, `blue`, `indigo`, `violet`, `white`, `magenta`, `cyan`.

### L3 on brightness (numeric)
Gang 3 ON LED brightness.
Value can be found in the published state on the `l3_on_brightness` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"l3_on_brightness": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"l3_on_brightness": VALUE}`.
The minimal value is `0` and the maximum value is `100`.

### L3 off color (enum)
Gang 3 OFF LED colour.
Value can be found in the published state on the `l3_off_color` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"l3_off_color": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"l3_off_color": "VALUE"}`.
The possible values are: `red`, `orange`, `yellow`, `green`, `blue`, `indigo`, `violet`, `white`, `magenta`, `cyan`.

### L3 off brightness (numeric)
Gang 3 OFF LED brightness.
Value can be found in the published state on the `l3_off_brightness` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"l3_off_brightness": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"l3_off_brightness": VALUE}`.
The minimal value is `0` and the maximum value is `100`.

### L4 on color (enum)
Gang 4 ON LED colour.
Value can be found in the published state on the `l4_on_color` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"l4_on_color": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"l4_on_color": "VALUE"}`.
The possible values are: `red`, `orange`, `yellow`, `green`, `blue`, `indigo`, `violet`, `white`, `magenta`, `cyan`.

### L4 on brightness (numeric)
Gang 4 ON LED brightness.
Value can be found in the published state on the `l4_on_brightness` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"l4_on_brightness": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"l4_on_brightness": VALUE}`.
The minimal value is `0` and the maximum value is `100`.

### L4 off color (enum)
Gang 4 OFF LED colour.
Value can be found in the published state on the `l4_off_color` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"l4_off_color": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"l4_off_color": "VALUE"}`.
The possible values are: `red`, `orange`, `yellow`, `green`, `blue`, `indigo`, `violet`, `white`, `magenta`, `cyan`.

### L4 off brightness (numeric)
Gang 4 OFF LED brightness.
Value can be found in the published state on the `l4_off_brightness` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"l4_off_brightness": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"l4_off_brightness": VALUE}`.
The minimal value is `0` and the maximum value is `100`.

### L5 on color (enum)
Gang 5 ON LED colour.
Value can be found in the published state on the `l5_on_color` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"l5_on_color": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"l5_on_color": "VALUE"}`.
The possible values are: `red`, `orange`, `yellow`, `green`, `blue`, `indigo`, `violet`, `white`, `magenta`, `cyan`.

### L5 on brightness (numeric)
Gang 5 ON LED brightness.
Value can be found in the published state on the `l5_on_brightness` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"l5_on_brightness": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"l5_on_brightness": VALUE}`.
The minimal value is `0` and the maximum value is `100`.

### L5 off color (enum)
Gang 5 OFF LED colour.
Value can be found in the published state on the `l5_off_color` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"l5_off_color": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"l5_off_color": "VALUE"}`.
The possible values are: `red`, `orange`, `yellow`, `green`, `blue`, `indigo`, `violet`, `white`, `magenta`, `cyan`.

### L5 off brightness (numeric)
Gang 5 OFF LED brightness.
Value can be found in the published state on the `l5_off_brightness` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"l5_off_brightness": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"l5_off_brightness": VALUE}`.
The minimal value is `0` and the maximum value is `100`.

### L6 on color (enum)
Gang 6 ON LED colour.
Value can be found in the published state on the `l6_on_color` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"l6_on_color": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"l6_on_color": "VALUE"}`.
The possible values are: `red`, `orange`, `yellow`, `green`, `blue`, `indigo`, `violet`, `white`, `magenta`, `cyan`.

### L6 on brightness (numeric)
Gang 6 ON LED brightness.
Value can be found in the published state on the `l6_on_brightness` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"l6_on_brightness": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"l6_on_brightness": VALUE}`.
The minimal value is `0` and the maximum value is `100`.

### L6 off color (enum)
Gang 6 OFF LED colour.
Value can be found in the published state on the `l6_off_color` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"l6_off_color": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"l6_off_color": "VALUE"}`.
The possible values are: `red`, `orange`, `yellow`, `green`, `blue`, `indigo`, `violet`, `white`, `magenta`, `cyan`.

### L6 off brightness (numeric)
Gang 6 OFF LED brightness.
Value can be found in the published state on the `l6_off_brightness` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"l6_off_brightness": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"l6_off_brightness": VALUE}`.
The minimal value is `0` and the maximum value is `100`.

