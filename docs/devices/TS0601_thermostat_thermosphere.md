---
title: "Tuya TS0601_thermostat_thermosphere control via MQTT"
description: "Integrate your Tuya TS0601_thermostat_thermosphere via Zigbee2MQTT with whatever smart home infrastructure you are using without the vendor's bridge or gateway."
addedAt: 2024-10-31T20:34:53
pageClass: device-page
---

<!-- !!!! -->
<!-- ATTENTION: This file is auto-generated through docgen! -->
<!-- You can only edit the "Notes"-Section between the two comment lines "Notes BEGIN" and "Notes END". -->
<!-- Do not use h1 or h2 heading within "## Notes"-Section. -->
<!-- !!!! -->

# Tuya TS0601_thermostat_thermosphere

|     |     |
|-----|-----|
| Model | TS0601_thermostat_thermosphere  |
| Vendor  | [Tuya](/supported-devices/#v=Tuya)  |
| Description | ThermoSphere thermostat |
| Exposes | climate (system_mode, current_heating_setpoint, local_temperature), sensor_mode, adaptive_start, max_temperature_limit, min_temperature_limit, boost, display_brightness, holiday_start_stop, holiday_temperature, frost_protection, switch_delay, power_rating, open_window_active, open_window_sensing_time, open_window_drop_limit, open_window_off_time, schedule_monday, schedule_tuesday, schedule_wednesday, schedule_thursday, schedule_friday, schedule_saturday, schedule_sunday |
| Picture | ![Tuya TS0601_thermostat_thermosphere](https://www.zigbee2mqtt.io/images/devices/TS0601_thermostat_thermosphere.png) |



<!-- Notes BEGIN: You can edit here. Add "## Notes" headline if not already present. -->


<!-- Notes END: Do not edit below this line -->



## Options
*[How to use device type specific configuration](../guide/configuration/devices-groups.md#specific-device-options)*

* `time_start`: Reply to Tuya-specific time synchronization requests: "1970" - Reply with seconds since 1970/01/01 (recommended, should stop the device from asking), "2000" - Reply with seconds since 2000/01/01 (use if the weekday is wrong with 1970), "off" - Don't reply (use if replying causes too much traffic). Default for this device: "1970". The value must be one of `1970`, `2000`, `off`


## Exposes

### Climate 
This climate device supports the following features: `system_mode`, `current_heating_setpoint`, `local_temperature`.
- `current_heating_setpoint`: Temperature setpoint. To control publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"current_heating_setpoint": VALUE}` where `VALUE` is the °C between `5` and `35`. Reading (`/get`) this attribute is not possible.
- `local_temperature`: Current temperature measured on the device (in °C). Reading (`/get`) this attribute is not possible.
- `system_mode`: Whether the thermostat is turned on or off. To control publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"system_mode": "VALUE"}` where `VALUE` is one of: `off`, `auto`. Reading (`/get`) this attribute is not possible.

### Sensor mode (enum)
What type of sensor are you using to measure the temperature of the floor?.
Value can be found in the published state on the `sensor_mode` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"sensor_mode": "VALUE"}`.
The possible values are: `room_temperature`, `floor_temperature`, `room_with_floor_limit`.

### Adaptive start (binary)
Preheat the room to the desired temperature before the scheduled start time..
Value can be found in the published state on the `adaptive_start` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"adaptive_start": "VALUE"}`.
If value equals `ON` adaptive start is ON, if `OFF` OFF.

### Max temperature limit (numeric)
Maximum temperature (default: 35 ºC).
Value can be found in the published state on the `max_temperature_limit` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"max_temperature_limit": VALUE}`.
The minimal value is `5` and the maximum value is `35`.
The unit of this value is `°C`.

### Min temperature limit (numeric)
Minimum temperature limit for frost protection. Turns the thermostat on regardless of setpoint if the temperature drops below this..
Value can be found in the published state on the `min_temperature_limit` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"min_temperature_limit": VALUE}`.
The minimal value is `1` and the maximum value is `5`.
The unit of this value is `°C`.

### Boost (enum)
Override the schedule and boost at the current temperature until turned off.
Value can be found in the published state on the `boost` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"boost": "VALUE"}`.
The possible values are: `ON`, `OFF`.

### Display brightness (numeric)
Brightness of the display when in use.
Value can be found in the published state on the `display_brightness` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"display_brightness": VALUE}`.
The minimal value is `0` and the maximum value is `100`.

### Holiday start stop (numeric)
Set the number of days of holiday, this will start immediately..
Value can be found in the published state on the `holiday_start_stop` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"holiday_start_stop": VALUE}`.
The minimal value is `0` and the maximum value is `99`.

### Holiday temperature (numeric)
Holiday temperature.
Value can be found in the published state on the `holiday_temperature` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"holiday_temperature": VALUE}`.
The minimal value is `5` and the maximum value is `35`.
The unit of this value is `°C`.

### Frost protection (binary)
Turning on will keep heating at the minimum temperature limit.
Value can be found in the published state on the `frost_protection` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"frost_protection": "VALUE"}`.
If value equals `ON` frost protection is ON, if `OFF` OFF.

### Switch delay (numeric)
How long to wait between making a change and it taking effect.
Value can be found in the published state on the `switch_delay` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"switch_delay": VALUE}`.
The minimal value is `10` and the maximum value is `90`.
The unit of this value is `s`.

### Power rating (numeric)
How much power is the underfloor heating rated to. Entering a value will allow the Thermostat to record a value of power usage that can be checked under settings on the physical Thermostat.
Value can be found in the published state on the `power_rating` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"power_rating": VALUE}`.
The minimal value is `0` and the maximum value is `4500`.
The unit of this value is `W`.

### Open window active (binary)
When active the heating will cut off if an Open Window is detected.
Value can be found in the published state on the `open_window_active` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"open_window_active": "VALUE"}`.
If value equals `ON` open window active is ON, if `OFF` OFF.

### Open window sensing time (numeric)
The duration that the drop in temperature needs to occur over.
Value can be found in the published state on the `open_window_sensing_time` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"open_window_sensing_time": VALUE}`.
The minimal value is `1` and the maximum value is `30`.
The unit of this value is `minutes`.

### Open window drop limit (numeric)
The drop in ambient room temperature that will trigger an open window warning.
Value can be found in the published state on the `open_window_drop_limit` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"open_window_drop_limit": VALUE}`.
The minimal value is `2` and the maximum value is `4`.
The unit of this value is `C`.

### Open window off time (numeric)
The length of time the drop in temperature must be consistent for to turn the heating off.
Value can be found in the published state on the `open_window_off_time` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"open_window_off_time": VALUE}`.
The minimal value is `10` and the maximum value is `60`.
The unit of this value is `minutes`.

### Schedule monday (text)
Schedule for monday, example: "06:00/19.0 09:00/16.0 16:00/25.0 23:30/16.0".
Value can be found in the published state on the `schedule_monday` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"schedule_monday": "VALUE"}`.

### Schedule tuesday (text)
Schedule for tuesday, example: "06:00/19.0 09:00/16.0 16:00/25.0 23:30/16.0".
Value can be found in the published state on the `schedule_tuesday` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"schedule_tuesday": "VALUE"}`.

### Schedule wednesday (text)
Schedule for wednesday, example: "06:00/19.0 09:00/16.0 16:00/25.0 23:30/16.0".
Value can be found in the published state on the `schedule_wednesday` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"schedule_wednesday": "VALUE"}`.

### Schedule thursday (text)
Schedule for thursday, example: "06:00/19.0 09:00/16.0 16:00/25.0 23:30/16.0".
Value can be found in the published state on the `schedule_thursday` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"schedule_thursday": "VALUE"}`.

### Schedule friday (text)
Schedule for friday, example: "06:00/19.0 09:00/16.0 16:00/25.0 23:30/16.0".
Value can be found in the published state on the `schedule_friday` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"schedule_friday": "VALUE"}`.

### Schedule saturday (text)
Schedule for saturday, example: "06:00/19.0 09:00/16.0 16:00/25.0 23:30/16.0".
Value can be found in the published state on the `schedule_saturday` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"schedule_saturday": "VALUE"}`.

### Schedule sunday (text)
Schedule for sunday, example: "06:00/19.0 09:00/16.0 16:00/25.0 23:30/16.0".
Value can be found in the published state on the `schedule_sunday` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"schedule_sunday": "VALUE"}`.

