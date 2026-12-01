---
title: "Tuya T3E_mua6ucdj control via MQTT"
description: "Integrate your Tuya T3E_mua6ucdj via Zigbee2MQTT with whatever smart home infrastructure you are using without the vendor's bridge or gateway."
addedAt: 2026-12-01T14:15:27.168Z
pageClass: device-page
---

<!-- !!!! -->
<!-- ATTENTION: This file is auto-generated through docgen! -->
<!-- You can only edit the "Notes"-Section between the two comment lines "Notes BEGIN" and "Notes END". -->
<!-- Do not use h1 or h2 heading within "## Notes"-Section. -->
<!-- !!!! -->

# Tuya T3E_mua6ucdj

|     |     |
|-----|-----|
| Model | T3E_mua6ucdj  |
| Vendor  | [Tuya](/supported-devices/#v=Tuya)  |
| Description | T3E touch panel with 3 relays and scene buttons |
| Exposes | switch (state), scene_switch_1_1, scene_switch_1_2, scene_switch_1_3, scene_switch_1_4, scene_switch_2_1, scene_switch_2_2, scene_switch_2_3, scene_switch_2_4, scene_switch_3_1, scene_switch_3_2, scene_switch_3_3, scene_switch_3_4, action |
| Picture | ![Tuya T3E_mua6ucdj](https://www.zigbee2mqtt.io/images/devices/T3E_mua6ucdj.png) |



<!-- Notes BEGIN: You can edit here. Add "## Notes" headline if not already present. -->


<!-- Notes END: Do not edit below this line -->



## Options
*[How to use device type specific configuration](../guide/configuration/devices-groups.md#specific-device-options)*

* `time_start`: Reply to Tuya-specific time synchronization requests: "1970" - Reply with seconds since 1970/01/01 (recommended, should stop the device from asking), "2000" - Reply with seconds since 2000/01/01 (use if the weekday is wrong with 1970), "off" - Don't reply (use if replying causes too much traffic). Default for this device: "off". The value must be one of `1970`, `2000`, `off`


## Exposes

### Switch (l1 endpoint)
The current state of this switch is in the published state under the `state_l1` property (value is `ON` or `OFF`).
To control this switch publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"state_l1": "ON"}`, `{"state_l1": "OFF"}` or `{"state_l1": "TOGGLE"}`.
To read the current state of this switch publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"state_l1": ""}`.

### Switch (l2 endpoint)
The current state of this switch is in the published state under the `state_l2` property (value is `ON` or `OFF`).
To control this switch publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"state_l2": "ON"}`, `{"state_l2": "OFF"}` or `{"state_l2": "TOGGLE"}`.
To read the current state of this switch publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"state_l2": ""}`.

### Switch (l3 endpoint)
The current state of this switch is in the published state under the `state_l3` property (value is `ON` or `OFF`).
To control this switch publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"state_l3": "ON"}`, `{"state_l3": "OFF"}` or `{"state_l3": "TOGGLE"}`.
To read the current state of this switch publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"state_l3": ""}`.

### Scene switch 1 1 (binary)
Panel scene switch.
Value can be found in the published state on the `scene_switch_1_1` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"scene_switch_1_1": "VALUE"}`.
If value equals `ON` scene switch 1 1 is ON, if `OFF` OFF.

### Scene switch 1 2 (binary)
Panel scene switch.
Value can be found in the published state on the `scene_switch_1_2` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"scene_switch_1_2": "VALUE"}`.
If value equals `ON` scene switch 1 2 is ON, if `OFF` OFF.

### Scene switch 1 3 (binary)
Panel scene switch.
Value can be found in the published state on the `scene_switch_1_3` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"scene_switch_1_3": "VALUE"}`.
If value equals `ON` scene switch 1 3 is ON, if `OFF` OFF.

### Scene switch 1 4 (binary)
Panel scene switch.
Value can be found in the published state on the `scene_switch_1_4` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"scene_switch_1_4": "VALUE"}`.
If value equals `ON` scene switch 1 4 is ON, if `OFF` OFF.

### Scene switch 2 1 (binary)
Panel scene switch.
Value can be found in the published state on the `scene_switch_2_1` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"scene_switch_2_1": "VALUE"}`.
If value equals `ON` scene switch 2 1 is ON, if `OFF` OFF.

### Scene switch 2 2 (binary)
Panel scene switch.
Value can be found in the published state on the `scene_switch_2_2` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"scene_switch_2_2": "VALUE"}`.
If value equals `ON` scene switch 2 2 is ON, if `OFF` OFF.

### Scene switch 2 3 (binary)
Panel scene switch.
Value can be found in the published state on the `scene_switch_2_3` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"scene_switch_2_3": "VALUE"}`.
If value equals `ON` scene switch 2 3 is ON, if `OFF` OFF.

### Scene switch 2 4 (binary)
Panel scene switch.
Value can be found in the published state on the `scene_switch_2_4` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"scene_switch_2_4": "VALUE"}`.
If value equals `ON` scene switch 2 4 is ON, if `OFF` OFF.

### Scene switch 3 1 (binary)
Panel scene switch.
Value can be found in the published state on the `scene_switch_3_1` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"scene_switch_3_1": "VALUE"}`.
If value equals `ON` scene switch 3 1 is ON, if `OFF` OFF.

### Scene switch 3 2 (binary)
Panel scene switch.
Value can be found in the published state on the `scene_switch_3_2` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"scene_switch_3_2": "VALUE"}`.
If value equals `ON` scene switch 3 2 is ON, if `OFF` OFF.

### Scene switch 3 3 (binary)
Panel scene switch.
Value can be found in the published state on the `scene_switch_3_3` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"scene_switch_3_3": "VALUE"}`.
If value equals `ON` scene switch 3 3 is ON, if `OFF` OFF.

### Scene switch 3 4 (binary)
Panel scene switch.
Value can be found in the published state on the `scene_switch_3_4` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"scene_switch_3_4": "VALUE"}`.
If value equals `ON` scene switch 3 4 is ON, if `OFF` OFF.

### Action (enum)
Triggered action (e.g. a button click).
Value can be found in the published state on the `action` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The possible values are: `scene_1`, `scene_2`, `scene_3`, `scene_4`, `scene_5`, `scene_6`, `smart_curtain_open`, `smart_curtain_stop`, `smart_curtain_close`, `roller_shutter_down`, `roller_shutter_stop`, `roller_shutter_up`, `blinds_open`, `blinds_stop`, `blinds_close`, `screen_down`, `screen_stop`, `screen_up`, `gauze_curtain_open`, `gauze_curtain_stop`, `gauze_curtain_close`, `smart_window_open`, `smart_window_stop`, `smart_window_close`, `air_conditioner_on`, `air_conditioner_off`, `air_conditioner_cooling`, `air_conditioner_heating`, `scene_switch_1_1_on`, `scene_switch_1_1_off`, `scene_switch_1_2_on`, `scene_switch_1_2_off`, `scene_switch_1_3_on`, `scene_switch_1_3_off`, `scene_switch_1_4_on`, `scene_switch_1_4_off`, `scene_switch_2_1_on`, `scene_switch_2_1_off`, `scene_switch_2_2_on`, `scene_switch_2_2_off`, `scene_switch_2_3_on`, `scene_switch_2_3_off`, `scene_switch_2_4_on`, `scene_switch_2_4_off`, `scene_switch_3_1_on`, `scene_switch_3_1_off`, `scene_switch_3_2_on`, `scene_switch_3_2_off`, `scene_switch_3_3_on`, `scene_switch_3_3_off`, `scene_switch_3_4_on`, `scene_switch_3_4_off`.

