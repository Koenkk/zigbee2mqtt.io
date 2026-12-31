---
title: "ENGO EONE-230 control via MQTT"
description: "Integrate your ENGO EONE-230 via Zigbee2MQTT with whatever smart home infrastructure you are using without the vendor's bridge or gateway."
addedAt: 2026-12-31T16:51:50.146Z
pageClass: device-page
---

<!-- !!!! -->
<!-- ATTENTION: This file is auto-generated through docgen! -->
<!-- You can only edit the "Notes"-Section between the two comment lines "Notes BEGIN" and "Notes END". -->
<!-- Do not use h1 or h2 heading within "## Notes"-Section. -->
<!-- !!!! -->

# ENGO EONE-230

|     |     |
|-----|-----|
| Model | EONE-230  |
| Vendor  | [ENGO](/supported-devices/#v=ENGO)  |
| Description | Zigbee smart thermostat |
| Exposes | state, climate (system_mode, current_heating_setpoint, local_temperature, local_temperature_calibration, running_state, preset), work_state, floor_temperature, humidity, relay_mode, child_lock, password_set, pin_to_unlock, backlight, sensor_error, sensor_choose, holiday_temperature, holiday_days, frost_set, max_floor_temp_heating, min_floor_temp_heating, max_floor_temp_cooling, min_floor_temp_cooling, control_algorithm, valve_protection, comfort_warm_floor, temp_resolution, max_temperature, min_temperature, schedule_monday, schedule_tuesday, schedule_wednesday, schedule_thursday, schedule_friday, schedule_saturday, schedule_sunday |
| Picture | ![ENGO EONE-230](https://www.zigbee2mqtt.io/images/devices/EONE-230.png) |
| White-label | ENGO EONE-230W, ENGO EONE-230B |



<!-- Notes BEGIN: You can edit here. Add "## Notes" headline if not already present. -->


<!-- Notes END: Do not edit below this line -->



## Options
*[How to use device type specific configuration](../guide/configuration/devices-groups.md#specific-device-options)*

* `time_start`: Reply to Tuya-specific time synchronization requests: "1970" - Reply with seconds since 1970/01/01 (recommended, should stop the device from asking), "2000" - Reply with seconds since 2000/01/01 (use if the weekday is wrong with 1970), "off" - Don't reply (use if replying causes too much traffic). Default for this device: "1970". The value must be one of `1970`, `2000`, `off`

* `humidity_calibration`: Calibrates the humidity value (absolute offset), takes into effect on next report of device. The value must be a number.

* `humidity_precision`: Number of digits after decimal point for humidity, takes into effect on next report of device. This option can only decrease the precision, not increase it. The value must be a number with a minimum value of `0` and with a maximum value of `3`


## Exposes

### State (binary)
Turn the thermostat ON/OFF.
Value can be found in the published state on the `state` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"state": "VALUE"}`.
If value equals `ON` state is ON, if `OFF` OFF.

### Climate 
This climate device supports the following features: `system_mode`, `current_heating_setpoint`, `local_temperature`, `local_temperature_calibration`, `running_state`, `preset`.
- `current_heating_setpoint`: Temperature setpoint. To control publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"current_heating_setpoint": VALUE}` where `VALUE` is the °C between `5` and `45`. Reading (`/get`) this attribute is not possible.
- `local_temperature`: Current temperature measured on the device (in °C). Reading (`/get`) this attribute is not possible.
- `system_mode`: Mode of this device. To control publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"system_mode": "VALUE"}` where `VALUE` is one of: `heat`, `cool`. Reading (`/get`) this attribute is not possible.
- `preset`: Mode of this device (similar to system_mode). To control publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"preset": "VALUE"}` where `VALUE` is one of: `manual`, `schedule`, `holiday`, `temporary`, `occupancy_off`, `frost`. Reading (`/get`) this attribute is not possible.
- `running_state`: The current running state. Possible values are: `idle`, `heat`, `cool`. Reading (`/get`) this attribute is not possible.
- `local_temperature_calibration`: Offset to add/subtract to the local temperature. To control publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"local_temperature_calibration": VALUE}.`The minimal value is `-3.5` and the maximum value is `3.5` with a step size of `0.1`.

### Work state (enum)
Detailed operating state.
Value can be found in the published state on the `work_state` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The possible values are: `idle_sensor_error`, `heating`, `heating_off`, `cooling`, `cooling_off`, `warm_floor_active`, `heating_off_floor_over_temp`, `heating_floor_low_temp`, `cooling_off_floor_low_temp`, `cooling_floor_over_temp`, `heating_frost_protection`, `heating_off_switch_off`, `heating_valve_protection`.

### Floor temperature (numeric)
Measured floor temperature.
Value can be found in the published state on the `floor_temperature` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The unit of this value is `°C`.

### Humidity (numeric)
Measured relative humidity.
Value can be found in the published state on the `humidity` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The unit of this value is `%`.

### Relay mode (enum)
Relay mode.
Value can be found in the published state on the `relay_mode` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"relay_mode": "VALUE"}`.
The possible values are: `NO`, `NC`, `OFF`.

### Child lock (binary)
Enables/disables physical input on the device.
Value can be found in the published state on the `child_lock` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"child_lock": "VALUE"}`.
If value equals `LOCK` child lock is ON, if `UNLOCK` OFF.

### Password set (binary)
Whether a PIN is set.
Value can be found in the published state on the `password_set` property.
It's not possible to read (`/get`) or write (`/set`) this value.
If value equals `ON` password set is ON, if `OFF` OFF.

### Pin to unlock (binary)
Require the PIN to unlock the keys.
Value can be found in the published state on the `pin_to_unlock` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"pin_to_unlock": "VALUE"}`.
If value equals `ON` pin to unlock is ON, if `OFF` OFF.

### Backlight (numeric)
Backlight brightness.
Value can be found in the published state on the `backlight` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"backlight": VALUE}`.
The minimal value is `10` and the maximum value is `100`.
The unit of this value is `%`.

### Sensor error (enum)
Sensor error status.
Value can be found in the published state on the `sensor_error` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The possible values are: `normal`, `E1`, `E2`.

### Sensor choose (enum)
Input S1/S2: disabled (internal sensor only), floor sensor, external room sensor or occupancy contact.
Value can be found in the published state on the `sensor_choose` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"sensor_choose": "VALUE"}`.
The possible values are: `disabled`, `floor`, `external`, `occupancy`.

### Holiday temperature (numeric)
Holiday temperature.
Value can be found in the published state on the `holiday_temperature` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"holiday_temperature": VALUE}`.
The minimal value is `5` and the maximum value is `45`.
The unit of this value is `°C`.

### Holiday days (numeric)
Number of holiday days.
Value can be found in the published state on the `holiday_days` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"holiday_days": VALUE}`.
The minimal value is `1` and the maximum value is `30`.
The unit of this value is `days`.

### Frost set (numeric)
Frost protection temperature.
Value can be found in the published state on the `frost_set` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"frost_set": VALUE}`.
The minimal value is `5` and the maximum value is `17`.
The unit of this value is `°C`.

### Max floor temp heating (numeric)
Maximum floor temperature while heating (requires sensor_choose floor).
Value can be found in the published state on the `max_floor_temp_heating` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"max_floor_temp_heating": VALUE}`.
The minimal value is `5` and the maximum value is `45`.
The unit of this value is `°C`.

### Min floor temp heating (numeric)
Minimum floor temperature while heating (requires sensor_choose floor).
Value can be found in the published state on the `min_floor_temp_heating` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"min_floor_temp_heating": VALUE}`.
The minimal value is `5` and the maximum value is `45`.
The unit of this value is `°C`.

### Max floor temp cooling (numeric)
Maximum floor temperature while cooling (requires sensor_choose floor).
Value can be found in the published state on the `max_floor_temp_cooling` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"max_floor_temp_cooling": VALUE}`.
The minimal value is `5` and the maximum value is `45`.
The unit of this value is `°C`.

### Min floor temp cooling (numeric)
Minimum floor temperature while cooling (requires sensor_choose floor).
Value can be found in the published state on the `min_floor_temp_cooling` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"min_floor_temp_cooling": VALUE}`.
The minimal value is `5` and the maximum value is `45`.
The unit of this value is `°C`.

### Control algorithm (enum)
Control algorithm.
Value can be found in the published state on the `control_algorithm` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"control_algorithm": "VALUE"}`.
The possible values are: `TPI_UFH`, `TPI_RAD`, `TPI_ELE`, `HIS_02`, `HIS_04`, `HIS_06`, `HIS_08`, `HIS_10`, `HIS_20`, `HIS_30`, `HIS_40`.

### Valve protection (enum)
Prevents valve blockage during long periods of inactivity, anti_stop also runs the circulation pump.
Value can be found in the published state on the `valve_protection` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"valve_protection": "VALUE"}`.
The possible values are: `off`, `on`, `anti_stop`.

### Comfort warm floor (enum)
Comfort warm floor: after 60 minutes without heat demand, heat for the selected time.
Value can be found in the published state on the `comfort_warm_floor` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"comfort_warm_floor": "VALUE"}`.
The possible values are: `OFF`, `7_min`, `11_min`, `15_min`, `19_min`, `23_min`.

### Temp resolution (enum)
Temperature resolution in °C.
Value can be found in the published state on the `temp_resolution` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"temp_resolution": "VALUE"}`.
The possible values are: `0.1`, `0.5`.

### Max temperature (numeric)
Maximum temperature.
Value can be found in the published state on the `max_temperature` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"max_temperature": VALUE}`.
The minimal value is `5` and the maximum value is `45`.
The unit of this value is `°C`.

### Min temperature (numeric)
Minimum temperature.
Value can be found in the published state on the `min_temperature` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"min_temperature": VALUE}`.
The minimal value is `5` and the maximum value is `45`.
The unit of this value is `°C`.

### Schedule monday (text)
Schedule for monday, example: "00:00/19 04:00/20 09:00/20 13:00/20 18:00/19 21:00/19".
Value can be found in the published state on the `schedule_monday` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"schedule_monday": "VALUE"}`.

### Schedule tuesday (text)
Schedule for tuesday, example: "00:00/19 04:00/20 09:00/20 13:00/20 18:00/19 21:00/19".
Value can be found in the published state on the `schedule_tuesday` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"schedule_tuesday": "VALUE"}`.

### Schedule wednesday (text)
Schedule for wednesday, example: "00:00/19 04:00/20 09:00/20 13:00/20 18:00/19 21:00/19".
Value can be found in the published state on the `schedule_wednesday` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"schedule_wednesday": "VALUE"}`.

### Schedule thursday (text)
Schedule for thursday, example: "00:00/19 04:00/20 09:00/20 13:00/20 18:00/19 21:00/19".
Value can be found in the published state on the `schedule_thursday` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"schedule_thursday": "VALUE"}`.

### Schedule friday (text)
Schedule for friday, example: "00:00/19 04:00/20 09:00/20 13:00/20 18:00/19 21:00/19".
Value can be found in the published state on the `schedule_friday` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"schedule_friday": "VALUE"}`.

### Schedule saturday (text)
Schedule for saturday, example: "00:00/19 04:00/20 09:00/20 13:00/20 18:00/19 21:00/19".
Value can be found in the published state on the `schedule_saturday` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"schedule_saturday": "VALUE"}`.

### Schedule sunday (text)
Schedule for sunday, example: "00:00/19 04:00/20 09:00/20 13:00/20 18:00/19 21:00/19".
Value can be found in the published state on the `schedule_sunday` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"schedule_sunday": "VALUE"}`.

