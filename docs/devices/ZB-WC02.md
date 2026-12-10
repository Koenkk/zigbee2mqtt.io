---
title: "easyiot ZB-WC02 control via MQTT"
description: "Integrate your easyiot ZB-WC02 via Zigbee2MQTT with whatever smart home infrastructure you are using without the vendor's bridge or gateway."
addedAt: 2026-12-01T14:10:59.645Z
pageClass: device-page
---

<!-- !!!! -->
<!-- ATTENTION: This file is auto-generated through docgen! -->
<!-- You can only edit the "Notes"-Section between the two comment lines "Notes BEGIN" and "Notes END". -->
<!-- Do not use h1 or h2 heading within "## Notes"-Section. -->
<!-- !!!! -->

# easyiot ZB-WC02

|     |     |
|-----|-----|
| Model | ZB-WC02  |
| Vendor  | [easyiot](/supported-devices/#v=easyiot)  |
| Description | Dooya Curtain Motor Controller |
| Exposes | last_received_command, send_command, cover (state, position) |
| Picture | ![easyiot ZB-WC02](https://www.zigbee2mqtt.io/images/devices/ZB-WC02.png) |



<!-- Notes BEGIN: You can edit here. Add "## Notes" headline if not already present. -->


<!-- Notes END: Do not edit below this line -->



## Options
*[How to use device type specific configuration](../guide/configuration/devices-groups.md#specific-device-options)*

* `invert_cover`: Inverts the reported cover position and the state derived from it, false: open=100,close=0, true: open=0,close=100 (default false). The value must be `true` or `false`

* `cover_position_tilt_disable_report`: Do not publish set cover target position as a normal 'position' value (default false). The value must be `true` or `false`


## Exposes

### Last received command (text)
Received dooya curtain command.
Value can be found in the published state on the `last_received_command` property.
It's not possible to read (`/get`) or write (`/set`) this value.

### Send command (text)
Send the Dooya unified serial protocol to set non-standard functions,                     such as travel limits, etc. This protocol is provided by Dooya..
Value will **not** be published in the state.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"send_command": "VALUE"}`.

### Cover 
The current state of this cover is in the published state under the `state` property (value is `OPEN` or `CLOSE`).
To control this cover publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"state": "OPEN"}`, `{"state": "CLOSE"}`, `{"state": "STOP"}`.
It's not possible to read (`/get`) this value.
To change the position publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"position": VALUE}` where `VALUE` is a number between `0` and `100`.

