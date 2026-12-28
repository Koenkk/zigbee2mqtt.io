---
title: "LibraSoft visspoint-io4 control via MQTT"
description: "Integrate your LibraSoft visspoint-io4 via Zigbee2MQTT with whatever smart home infrastructure you are using without the vendor's bridge or gateway."
addedAt: 2026-12-01T14:10:59.712Z
pageClass: device-page
---

<!-- !!!! -->
<!-- ATTENTION: This file is auto-generated through docgen! -->
<!-- You can only edit the "Notes"-Section between the two comment lines "Notes BEGIN" and "Notes END". -->
<!-- Do not use h1 or h2 heading within "## Notes"-Section. -->
<!-- !!!! -->

# LibraSoft visspoint-io4

|     |     |
|-----|-----|
| Model | visspoint-io4  |
| Vendor  | [LibraSoft](/supported-devices/#v=LibraSoft)  |
| Description | I/O module with 4 relays and 4 dry contact inputs |
| Exposes | switch (state), trigger, input |
| Picture | ![LibraSoft visspoint-io4](https://www.zigbee2mqtt.io/images/devices/visspoint-io4.png) |



<!-- Notes BEGIN: You can edit here. Add "## Notes" headline if not already present. -->


<!-- Notes END: Do not edit below this line -->



## Options
*[How to use device type specific configuration](../guide/configuration/devices-groups.md#specific-device-options)*

* `state_action`: State actions will also be published as 'action' when true (default false). The value must be `true` or `false`


## Exposes

### Switch (1 endpoint)
The current state of this switch is in the published state under the `state_1` property (value is `ON` or `OFF`).
To control this switch publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"state_1": "ON"}`, `{"state_1": "OFF"}` or `{"state_1": "TOGGLE"}`.
To read the current state of this switch publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"state_1": ""}`.

#### On with timed off
When setting the state to ON, it might be possible to specify an automatic shutoff after a certain amount of time. To do this add an additional property `on_time` to the payload which is the time in seconds the state should remain on.
Additionally an `off_wait_time` property can be added to the payload to specify the cooldown time in seconds when the switch will not answer to other on with timed off commands.
Support depends on the switch firmware. Some devices might require both `on_time` and `off_wait_time` to work
Examples : `{"state" : "ON", "on_time": 300}`, `{"state" : "ON", "on_time": 300, "off_wait_time": 120}`.

### Switch (2 endpoint)
The current state of this switch is in the published state under the `state_2` property (value is `ON` or `OFF`).
To control this switch publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"state_2": "ON"}`, `{"state_2": "OFF"}` or `{"state_2": "TOGGLE"}`.
To read the current state of this switch publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"state_2": ""}`.

#### On with timed off
When setting the state to ON, it might be possible to specify an automatic shutoff after a certain amount of time. To do this add an additional property `on_time` to the payload which is the time in seconds the state should remain on.
Additionally an `off_wait_time` property can be added to the payload to specify the cooldown time in seconds when the switch will not answer to other on with timed off commands.
Support depends on the switch firmware. Some devices might require both `on_time` and `off_wait_time` to work
Examples : `{"state" : "ON", "on_time": 300}`, `{"state" : "ON", "on_time": 300, "off_wait_time": 120}`.

### Switch (3 endpoint)
The current state of this switch is in the published state under the `state_3` property (value is `ON` or `OFF`).
To control this switch publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"state_3": "ON"}`, `{"state_3": "OFF"}` or `{"state_3": "TOGGLE"}`.
To read the current state of this switch publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"state_3": ""}`.

#### On with timed off
When setting the state to ON, it might be possible to specify an automatic shutoff after a certain amount of time. To do this add an additional property `on_time` to the payload which is the time in seconds the state should remain on.
Additionally an `off_wait_time` property can be added to the payload to specify the cooldown time in seconds when the switch will not answer to other on with timed off commands.
Support depends on the switch firmware. Some devices might require both `on_time` and `off_wait_time` to work
Examples : `{"state" : "ON", "on_time": 300}`, `{"state" : "ON", "on_time": 300, "off_wait_time": 120}`.

### Switch (4 endpoint)
The current state of this switch is in the published state under the `state_4` property (value is `ON` or `OFF`).
To control this switch publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"state_4": "ON"}`, `{"state_4": "OFF"}` or `{"state_4": "TOGGLE"}`.
To read the current state of this switch publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"state_4": ""}`.

#### On with timed off
When setting the state to ON, it might be possible to specify an automatic shutoff after a certain amount of time. To do this add an additional property `on_time` to the payload which is the time in seconds the state should remain on.
Additionally an `off_wait_time` property can be added to the payload to specify the cooldown time in seconds when the switch will not answer to other on with timed off commands.
Support depends on the switch firmware. Some devices might require both `on_time` and `off_wait_time` to work
Examples : `{"state" : "ON", "on_time": 300}`, `{"state" : "ON", "on_time": 300, "off_wait_time": 120}`.

### Trigger (numeric, 1 endpoint)
Pulse time: turning the relay ON switches it off again after this many seconds. 0 = plain switching (ON holds until OFF). Changing the value only stores it, nothing is switched..
Value can be found in the published state on the `trigger_1` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"trigger_1": VALUE}`.
The minimal value is `0` and the maximum value is `6553`.
The unit of this value is `s`.

### Trigger (numeric, 2 endpoint)
Pulse time: turning the relay ON switches it off again after this many seconds. 0 = plain switching (ON holds until OFF). Changing the value only stores it, nothing is switched..
Value can be found in the published state on the `trigger_2` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"trigger_2": VALUE}`.
The minimal value is `0` and the maximum value is `6553`.
The unit of this value is `s`.

### Trigger (numeric, 3 endpoint)
Pulse time: turning the relay ON switches it off again after this many seconds. 0 = plain switching (ON holds until OFF). Changing the value only stores it, nothing is switched..
Value can be found in the published state on the `trigger_3` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"trigger_3": VALUE}`.
The minimal value is `0` and the maximum value is `6553`.
The unit of this value is `s`.

### Trigger (numeric, 4 endpoint)
Pulse time: turning the relay ON switches it off again after this many seconds. 0 = plain switching (ON holds until OFF). Changing the value only stores it, nothing is switched..
Value can be found in the published state on the `trigger_4` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"trigger_4": VALUE}`.
The minimal value is `0` and the maximum value is `6553`.
The unit of this value is `s`.

### Input (binary, 1 endpoint)
Dry contact input: true = contact closed.
Value can be found in the published state on the `input_1` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"input_1": ""}`.
It's not possible to write (`/set`) this value.
If value equals `true` input is ON, if `false` OFF.

### Input (binary, 2 endpoint)
Dry contact input: true = contact closed.
Value can be found in the published state on the `input_2` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"input_2": ""}`.
It's not possible to write (`/set`) this value.
If value equals `true` input is ON, if `false` OFF.

### Input (binary, 3 endpoint)
Dry contact input: true = contact closed.
Value can be found in the published state on the `input_3` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"input_3": ""}`.
It's not possible to write (`/set`) this value.
If value equals `true` input is ON, if `false` OFF.

### Input (binary, 4 endpoint)
Dry contact input: true = contact closed.
Value can be found in the published state on the `input_4` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"input_4": ""}`.
It's not possible to write (`/set`) this value.
If value equals `true` input is ON, if `false` OFF.

