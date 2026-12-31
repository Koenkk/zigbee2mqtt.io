---
title: "easyiot ZB-ZL01 control via MQTT"
description: "Integrate your easyiot ZB-ZL01 via Zigbee2MQTT with whatever smart home infrastructure you are using without the vendor's bridge or gateway."
addedAt: 2026-03-31T19:04:38
pageClass: device-page
---

<!-- !!!! -->
<!-- ATTENTION: This file is auto-generated through docgen! -->
<!-- You can only edit the "Notes"-Section between the two comment lines "Notes BEGIN" and "Notes END". -->
<!-- Do not use h1 or h2 heading within "## Notes"-Section. -->
<!-- !!!! -->

# easyiot ZB-ZL01

|     |     |
|-----|-----|
| Model | ZB-ZL01  |
| Vendor  | [easyiot](/supported-devices/#v=easyiot)  |
| Description | Smart door lock |
| Exposes | lock_status, action_user, action_source_name, unlock_door, unlock_door_with_timeout, ephemeral_pin_code, card_code, ephemeral_clear_pin_code, ephemeral_clear_all_pin_code, battery, action |
| Picture | ![easyiot ZB-ZL01](https://www.zigbee2mqtt.io/images/devices/ZB-ZL01.png) |



<!-- Notes BEGIN: You can edit here. Add "## Notes" headline if not already present. -->


<!-- Notes END: Do not edit below this line -->




## Exposes

### Lock status (numeric)
Lock status reported by the lock, 0 means locked, 1 means unlocked.
Value can be found in the published state on the `lock_status` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"lock_status": ""}`.
It's not possible to write (`/set`) this value.

### Action user (numeric)
User ID that triggered the lock operation event.
Value can be found in the published state on the `action_user` property.
It's not possible to read (`/get`) or write (`/set`) this value.

### Action source name (enum)
Source of the lock operation event.
Value can be found in the published state on the `action_source_name` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The possible values are: `admin_password`, `normal_password`, `ephemeral_pin`, `card`, `fingerprint`, `too_many_errors`, `unknown`.

### Unlock door (text)
Enter password to unlock door.
Value will **not** be published in the state.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"unlock_door": "VALUE"}`.

### Unlock door with timeout (composite)
Can be set by publishing to `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"unlock_door_with_timeout": {"timeout": VALUE, "pin_code": "VALUE"}}`
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"unlock_door_with_timeout": ""}`.
- `timeout` (numeric): Number of seconds the PIN code is valid, 0 means lock will be re-locked 
- `pin_code` (text): Pincode to set, set pincode to null to clear 

### Ephemeral pin code (composite)
Can be set by publishing to `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"ephemeral_pin_code": {"start_time": VALUE, "end_time": VALUE, "timezone": VALUE, "userid": VALUE, "valid_times": VALUE, "pincode": "VALUE"}}`
- `start_time` (numeric): Temporary PIN start time (UNIX timestamp in seconds) 
- `end_time` (numeric): Temporary PIN end time (UNIX timestamp in seconds) 
- `timezone` (numeric): Timezone offset in hours from UTC (e.g. 8 for UTC+8, -5 for UTC-5) min value is -12, max value is 14
- `userid` (numeric): User ID for the temporary PIN (1-20) min value is 1, max value is 20
- `valid_times` (numeric): Number of times the temporary PIN can be used (0-255, 0 means unlimited) max value is 255
- `pincode` (text): The temporary PIN code (numeric string) 

### Card code (composite)
Can be set by publishing to `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"card_code": {"start_time": VALUE, "end_time": VALUE, "timezone": VALUE, "userid": VALUE, "valid_times": VALUE, "card_number": "VALUE"}}`
- `start_time` (numeric): Card start time (UNIX timestamp in seconds) 
- `end_time` (numeric): Card end time (UNIX timestamp in seconds) 
- `timezone` (numeric): Timezone offset in hours from UTC (e.g. 8 for UTC+8, -5 for UTC-5) min value is -12, max value is 14
- `userid` (numeric): User ID for the card (501-520) min value is 501, max value is 520
- `valid_times` (numeric): Number of times the card can be used (0-255, 0 means unlimited) max value is 255
- `card_number` (text): Card number as a 4-byte hexadecimal string (8 hex characters, e.g. 01020304, Usually, you can use an Android phone that supports NFC and install NFC software to obtain it.) 

### Ephemeral clear pin code (composite)
Can be set by publishing to `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"ephemeral_clear_pin_code": {"userid": VALUE}}`
- `userid` (numeric): User ID for the temporary PIN (1-20) min value is 1, max value is 20

### Ephemeral clear all pin code (composite)
Can be set by publishing to `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"ephemeral_clear_all_pin_code": {}}`

### Battery (numeric)
Remaining battery in %.
Value can be found in the published state on the `battery` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"battery": ""}`.
It's not possible to write (`/set`) this value.
The minimal value is `0` and the maximum value is `100`.
The unit of this value is `%`.

### Action (enum)
Triggered action (e.g. a button click).
Value can be found in the published state on the `action` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The possible values are: `unlock`, `unknown`.

