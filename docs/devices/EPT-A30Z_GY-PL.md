---
title: "HomyCloud EPT-A30Z/GY-PL control via MQTT"
description: "Integrate your HomyCloud EPT-A30Z/GY-PL via Zigbee2MQTT with whatever smart home infrastructure you are using without the vendor's bridge or gateway."
addedAt: 2026-12-01T14:10:59.683Z
pageClass: device-page
---

<!-- !!!! -->
<!-- ATTENTION: This file is auto-generated through docgen! -->
<!-- You can only edit the "Notes"-Section between the two comment lines "Notes BEGIN" and "Notes END". -->
<!-- Do not use h1 or h2 heading within "## Notes"-Section. -->
<!-- !!!! -->

# HomyCloud EPT-A30Z/GY-PL

|     |     |
|-----|-----|
| Model | EPT-A30Z/GY-PL  |
| Vendor  | [HomyCloud](/supported-devices/#v=HomyCloud)  |
| Description | 3-in-1 thermostat (AC, fresh air and floor heating) |
| Exposes | climate (current_heating_setpoint, local_temperature, system_mode, fan_mode), climate (current_heating_setpoint, local_temperature, system_mode), switch (state), fresh_air_speed, master_power, frost_protection, display_page, backlight_state, backlight_timeout, system_config, action |
| Picture | ![HomyCloud EPT-A30Z/GY-PL](https://www.zigbee2mqtt.io/images/devices/EPT-A30Z-GY-PL.png) |



<!-- Notes BEGIN: You can edit here. Add "## Notes" headline if not already present. -->


<!-- Notes END: Do not edit below this line -->


## OTA updates
This device supports OTA updates, for more information see [OTA updates](../guide/usage/ota_updates.md).


## Options
*[How to use device type specific configuration](../guide/configuration/devices-groups.md#specific-device-options)*

* `time_start`: Reply to Tuya-specific time synchronization requests: "1970" - Reply with seconds since 1970/01/01 (recommended, should stop the device from asking), "2000" - Reply with seconds since 2000/01/01 (use if the weekday is wrong with 1970), "off" - Don't reply (use if replying causes too much traffic). Default for this device: "1970". The value must be one of `1970`, `2000`, `off`


## Exposes

### Climate (ac endpoint)
This climate device supports the following features: `current_heating_setpoint`, `local_temperature`, `system_mode`, `fan_mode`.
- `current_heating_setpoint`: Temperature setpoint. To control publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"current_heating_setpoint_ac": VALUE}` where `VALUE` is the °C between `16` and `32`. Reading (`/get`) this attribute is not possible.
- `local_temperature`: Current temperature measured on the device (in °C). Reading (`/get`) this attribute is not possible.
- `system_mode`: Mode of this device. To control publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"system_mode_ac": "VALUE"}` where `VALUE` is one of: `off`, `auto`, `cool`, `heat`, `dry`, `fan_only`. Reading (`/get`) this attribute is not possible.

### Climate (floor endpoint)
This climate device supports the following features: `current_heating_setpoint`, `local_temperature`, `system_mode`.
- `current_heating_setpoint`: Temperature setpoint. To control publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"current_heating_setpoint_floor": VALUE}` where `VALUE` is the °C between `16` and `32`. Reading (`/get`) this attribute is not possible.
- `local_temperature`: Current temperature measured on the device (in °C). Reading (`/get`) this attribute is not possible.
- `system_mode`: Mode of this device. To control publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"system_mode_floor": "VALUE"}` where `VALUE` is one of: `off`, `heat`. Reading (`/get`) this attribute is not possible.

### Switch (fresh_air endpoint)
The current state of this switch is in the published state under the `state_fresh_air` property (value is `ON` or `OFF`).
To control this switch publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"state_fresh_air": "ON"}`, `{"state_fresh_air": "OFF"}` or `{"state_fresh_air": "TOGGLE"}`.
It's not possible to read (`/get`) this value.

### Fresh air speed (enum)
Fresh air fan speed.
Value can be found in the published state on the `fresh_air_speed` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"fresh_air_speed": "VALUE"}`.
The possible values are: `low`, `medium`, `high`.

### Master power (binary)
Master power for all HVAC systems.
Value can be found in the published state on the `master_power` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"master_power": "VALUE"}`.
If value equals `ON` master power is ON, if `OFF` OFF.

### Frost protection (binary)
Low temperature frost protection.
Value can be found in the published state on the `frost_protection` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"frost_protection": "VALUE"}`.
If value equals `ON` frost protection is ON, if `OFF` OFF.

### Display page (enum)
Active page on the screen.
Value can be found in the published state on the `display_page` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"display_page": "VALUE"}`.
The possible values are: `ac`, `fresh_air`, `floor`.

### Backlight state (enum)
Idle backlight brightness.
Value can be found in the published state on the `backlight_state` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"backlight_state": "VALUE"}`.
The possible values are: `full`, `low`, `off`.

### Backlight timeout (enum)
Backlight idle timeout.
Value can be found in the published state on the `backlight_timeout` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"backlight_timeout": "VALUE"}`.
The possible values are: `always_on`, `10s`, `30s`, `1min`, `5min`, `10min`, `30min`.

### System config (enum)
Enabled HVAC system combination.
Value can be found in the published state on the `system_config` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"system_config": "VALUE"}`.
The possible values are: `AC`, `HE`, `AH`, `NF`, `AN`, `NH`, `AL`.

### Action (enum)
Triggered action (e.g. a button click).
Value can be found in the published state on the `action` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The possible values are: `screen_wake`.

