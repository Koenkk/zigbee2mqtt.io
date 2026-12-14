---
title: "HZC Electric T000R_ZG control via MQTT"
description: "Integrate your HZC Electric T000R_ZG via Zigbee2MQTT with whatever smart home infrastructure you are using without the vendor's bridge or gateway."
addedAt: 2026-12-01T14:10:59.684Z
pageClass: device-page
---

<!-- !!!! -->
<!-- ATTENTION: This file is auto-generated through docgen! -->
<!-- You can only edit the "Notes"-Section between the two comment lines "Notes BEGIN" and "Notes END". -->
<!-- Do not use h1 or h2 heading within "## Notes"-Section. -->
<!-- !!!! -->

# HZC Electric T000R_ZG

|     |     |
|-----|-----|
| Model | T000R_ZG  |
| Vendor  | [HZC Electric](/supported-devices/#v=HZC%20Electric)  |
| Description | Thermostat |
| Exposes | climate (local_temperature, local_temperature_calibration, occupied_heating_setpoint, system_mode), battery, work_mode, window_status, window_check, boost_switch, boost_countdown, value_switch, control_type, value_opening, scale_switch, frost, frost_temp, keypad_lockout, display_mode, holiday_time, auto_time |
| Picture | ![HZC Electric T000R_ZG](https://www.zigbee2mqtt.io/images/devices/T000R_ZG.png) |



<!-- Notes BEGIN: You can edit here. Add "## Notes" headline if not already present. -->


<!-- Notes END: Do not edit below this line -->



## Options
*[How to use device type specific configuration](../guide/configuration/devices-groups.md#specific-device-options)*

* `thermostat_unit`: Controls the temperature unit of the thermostat (default celsius). The value must be one of `celsius`, `fahrenheit`


## Exposes

### Climate 
This climate device supports the following features: `local_temperature`, `local_temperature_calibration`, `occupied_heating_setpoint`, `system_mode`.
- `occupied_heating_setpoint`: Temperature setpoint. To control publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"occupied_heating_setpoint": VALUE}` where `VALUE` is the °C between `5` and `40`. To read send a message to `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"occupied_heating_setpoint": ""}`.
- `local_temperature`: Current temperature measured on the device (in °C). To read send a message to `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"local_temperature": ""}`.
- `system_mode`: Mode of this device. To control publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"system_mode": "VALUE"}` where `VALUE` is one of: `heat`, `off`. To read send a message to `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"system_mode": ""}`.
- `local_temperature_calibration`: Offset to add/subtract to the local temperature. To control publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"local_temperature_calibration": VALUE}.`To read send a message to `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"local_temperature": ""}`.The minimal value is `-9` and the maximum value is `9` with a step size of `0.5`.

### Battery (numeric)
Remaining battery in %.
Value can be found in the published state on the `battery` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"battery": ""}`.
It's not possible to write (`/set`) this value.
The minimal value is `0` and the maximum value is `100`.
The unit of this value is `%`.

### Work mode (enum)
Work mode.
Value can be found in the published state on the `work_mode` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"work_mode": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"work_mode": "VALUE"}`.
The possible values are: `manual`, `program`, `holiday`, `comfortable`, `eco`, `off`.

### Window status (binary)
Indicates if an open window is detected.
Value can be found in the published state on the `window_status` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"window_status": ""}`.
It's not possible to write (`/set`) this value.
If value equals `true` window status is ON, if `false` OFF.

### Window check (binary)
Enable open window detection.
Value can be found in the published state on the `window_check` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"window_check": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"window_check": "VALUE"}`.
If value equals `ON` window check is ON, if `OFF` OFF.

### Boost switch (binary)
Boost.
Value can be found in the published state on the `boost_switch` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"boost_switch": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"boost_switch": "VALUE"}`.
If value equals `ON` boost switch is ON, if `OFF` OFF.

### Boost countdown (numeric)
Boost duration.
Value can be found in the published state on the `boost_countdown` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"boost_countdown": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"boost_countdown": VALUE}`.
The minimal value is `1` and the maximum value is `90`.

### Value switch (binary)
Value switch.
Value can be found in the published state on the `value_switch` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"value_switch": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"value_switch": "VALUE"}`.
If value equals `ON` value switch is ON, if `OFF` OFF.

### Control type (enum)
Control type.
Value can be found in the published state on the `control_type` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"control_type": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"control_type": "VALUE"}`.
The possible values are: `PDPID`, `NF`.

### Value opening (numeric)
Value opening.
Value can be found in the published state on the `value_opening` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"value_opening": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"value_opening": VALUE}`.
The minimal value is `0` and the maximum value is `10`.

### Scale switch (binary)
Scale switch.
Value can be found in the published state on the `scale_switch` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"scale_switch": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"scale_switch": "VALUE"}`.
If value equals `ON` scale switch is ON, if `OFF` OFF.

### Frost (binary)
Frost protection.
Value can be found in the published state on the `frost` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"frost": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"frost": "VALUE"}`.
If value equals `ON` frost is ON, if `OFF` OFF.

### Frost temp (numeric)
Frost protection temperature.
Value can be found in the published state on the `frost_temp` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"frost_temp": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"frost_temp": VALUE}`.
The minimal value is `5` and the maximum value is `10`.
The unit of this value is `°C`.

### Keypad lockout (binary)
Keypad lockout.
Value can be found in the published state on the `keypad_lockout` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"keypad_lockout": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"keypad_lockout": "VALUE"}`.
If value equals `LOCK` keypad lockout is ON, if `UNLOCK` OFF.

### Display mode (enum)
Display orientation.
Value can be found in the published state on the `display_mode` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"display_mode": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"display_mode": "VALUE"}`.
The possible values are: `forward`, `reverse`.

### Holiday time (numeric)
Holiday mode duration.
Value can be found in the published state on the `holiday_time` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"holiday_time": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"holiday_time": VALUE}`.
The minimal value is `1` and the maximum value is `99`.
The unit of this value is `d`.

### Auto time (binary)
Enable automatic time sync.
Value can be found in the published state on the `auto_time` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"auto_time": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"auto_time": "VALUE"}`.
If value equals `ON` auto time is ON, if `OFF` OFF.

