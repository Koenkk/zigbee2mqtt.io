---
title: "Yale YMZB-100 control via MQTT"
description: "Integrate your Yale YMZB-100 via Zigbee2MQTT with whatever smart home infrastructure you are using without the vendor's bridge or gateway."
addedAt: 2026-12-31T16:51:50.140Z
pageClass: device-page
---

<!-- !!!! -->
<!-- ATTENTION: This file is auto-generated through docgen! -->
<!-- You can only edit the "Notes"-Section between the two comment lines "Notes BEGIN" and "Notes END". -->
<!-- Do not use h1 or h2 heading within "## Notes"-Section. -->
<!-- !!!! -->

# Yale YMZB-100

|     |     |
|-----|-----|
| Model | YMZB-100  |
| Vendor  | [Yale](/supported-devices/#v=Yale)  |
| Description | Doorman V2N lock module |
| Exposes | lock (state, lock_state), door_state, battery_low, volume, auto_relock, language, alarm_mode, part_alarm, pin_code, rfid_code, unknown_tag, action |
| Picture | ![Yale YMZB-100](https://www.zigbee2mqtt.io/images/devices/YMZB-100.png) |



<!-- Notes BEGIN: You can edit here. Add "## Notes" headline if not already present. -->


<!-- Notes END: Do not edit below this line -->



## Options
*[How to use device type specific configuration](../guide/configuration/devices-groups.md#specific-device-options)*

* `enable_key`: Firmware variant of the module; unset answers every known key. A wrong key only leaves the gate closed; challenges keep arriving about every 60 s. The value must be one of `eva`, `futurehome`

* `integration_slot`: User slot in which the integration code is stored, required to control the lock. The value must be a number with a minimum value of `0` and with a maximum value of `19`

* `integration_code`: 5 or 6 digit code used to activate the module, required to control the lock. Becomes a valid PIN code for the lock. The value must be textual.


## Exposes

### Lock 
The current state of this lock is in the published state under the `state` property (value is `LOCK` or `UNLOCK`).
To control this lock publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"state": "LOCK"}` or `{"state": "UNLOCK"}`.
To read the current state of this lock publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"state": ""}`.
This lock exposes a lock state which can be found in the published state under the `lock_state` property. It's not possible to read (`/get`) or write (`/set`) this value. The possible values are: `not_fully_locked`, `locked`, `unlocked`.

### Door state (enum)
State of the door.
Value can be found in the published state on the `door_state` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The possible values are: `open`, `closed`, `error_jammed`, `error_forced_open`, `error_unspecified`, `undefined`.

### Battery low (binary)
Indicates if the battery of this device is almost empty.
Value can be found in the published state on the `battery_low` property.
It's not possible to read (`/get`) or write (`/set`) this value.
If value equals `true` battery low is ON, if `false` OFF.

### Volume (enum)
Value can be found in the published state on the `volume` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"volume": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"volume": "VALUE"}`.
The possible values are: `silent`, `low`, `high`.

### Auto relock (binary)
Value can be found in the published state on the `auto_relock` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"auto_relock": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"auto_relock": "VALUE"}`.
If value equals `ON` auto relock is ON, if `OFF` OFF.

### Language (enum)
Value can be found in the published state on the `language` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"language": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"language": "VALUE"}`.
The possible values are: `english`, `danish`, `norwegian`, `swedish`.

### Alarm mode (enum)
Value can be found in the published state on the `alarm_mode` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"alarm_mode": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"alarm_mode": "VALUE"}`.
The possible values are: `off`, `home`, `away`.

### Part alarm (binary)
When enabled, unlocking is delayed by ~9 seconds to allow disarming an alarm.
Value can be found in the published state on the `part_alarm` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"part_alarm": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"part_alarm": "VALUE"}`.
If value equals `ON` part alarm is ON, if `OFF` OFF.

### Pin code (composite)
Can be set by publishing to `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"pin_code": {"user": VALUE, "pin_code": "VALUE"}}`
- `user` (numeric) max value is 9
- `pin_code` (text): 4 or 6 digits, leave empty to clear 

### Rfid code (composite)
Can be set by publishing to `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"rfid_code": {"user": VALUE, "rfid_code": "VALUE"}}`
- `user` (numeric) min value is 10, max value is 19
- `rfid_code` (text): Hex tag UID, leave empty to clear 

### Unknown tag (text)
UID of the last tag the lock rejected, to copy into rfid_code.
Value can be found in the published state on the `unknown_tag` property.
It's not possible to read (`/get`) or write (`/set`) this value.

### Action (enum)
Triggered action (e.g. a button click).
Value can be found in the published state on the `action` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The possible values are: `jammed`, `keypad_lock`, `keypad_unlock`, `manual_lock`, `manual_unlock`, `rf_lock`, `rf_unlock`, `auto_lock`, `tag_lock`, `tag_unlock`, `failed_to_lock`, `tamper_invalid_code`, `tamper_cover_removed`, `tamper_force_open`.

