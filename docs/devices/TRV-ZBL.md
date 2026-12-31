---
title: "SONOFF TRV-ZBL control via MQTT"
description: "Integrate your SONOFF TRV-ZBL via Zigbee2MQTT with whatever smart home infrastructure you are using without the vendor's bridge or gateway."
addedAt: 2026-10-01T20:03:32.038Z
pageClass: device-page
---

<!-- !!!! -->
<!-- ATTENTION: This file is auto-generated through docgen! -->
<!-- You can only edit the "Notes"-Section between the two comment lines "Notes BEGIN" and "Notes END". -->
<!-- Do not use h1 or h2 heading within "## Notes"-Section. -->
<!-- !!!! -->

# SONOFF TRV-ZBL

|     |     |
|-----|-----|
| Model | TRV-ZBL  |
| Vendor  | [SONOFF](/supported-devices/#v=SONOFF)  |
| Description | Zigbee thermostatic radiator valve |
| Exposes | climate (local_temperature, local_temperature_calibration, occupied_heating_setpoint, system_mode, running_state), battery, fault_status, screen_orientation, child_lock, open_window, frost_protection_temperature, temperature_sensor_select, external_temperature_input, external_temperature_input_1, external_temperature_input_1_state, external_temperature_input_2, external_temperature_input_2_state, external_temperature_input_3, external_temperature_input_3_state, external_temperature_input_4, external_temperature_input_4_state, external_temperature_input_5, external_temperature_input_5_state, device_work_mode, idle_steps, closing_steps, valve_opening_limit_voltage, valve_closing_limit_voltage, valve_motor_running_voltage, heating_valve_position, idle_valve_position, temperature_accuracy, smart_temperature_control, temporary_mode_mode, temporary_mode_duration, temporary_mode_target_temperature, low_battery_valve_state, schedule_active_group, schedule_group_to_edit, weekly_schedule_sunday, weekly_schedule_monday, weekly_schedule_tuesday, weekly_schedule_wednesday, weekly_schedule_thursday, weekly_schedule_friday, weekly_schedule_saturday, remote_temperature_linkage, remote_setpoint_temperature, open_window_detected, heat_percentage_hour, valve_travel_calibration, valve_opening, night_mode, night_mode_period, holiday_enabled, holiday_start_time, holiday_end_time, holiday_mode, holiday_target_temperature, direct_control_enable, duration_time, valve_direct_control_target, motor_travel_calibration_status |
| Picture | ![SONOFF TRV-ZBL](https://www.zigbee2mqtt.io/images/devices/TRV-ZBL.png) |



<!-- Notes BEGIN: You can edit here. Add "## Notes" headline if not already present. -->


<!-- Notes END: Do not edit below this line -->


## OTA updates
This device supports OTA updates, for more information see [OTA updates](../guide/usage/ota_updates.md).


## Options
*[How to use device type specific configuration](../guide/configuration/devices-groups.md#specific-device-options)*

* `thermostat_unit`: Controls the temperature unit of the thermostat (default celsius). The value must be one of `celsius`, `fahrenheit`


## Exposes

### Climate 
This climate device supports the following features: `local_temperature`, `local_temperature_calibration`, `occupied_heating_setpoint`, `system_mode`, `running_state`.
- `occupied_heating_setpoint`: Temperature setpoint. To control publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"occupied_heating_setpoint": VALUE}` where `VALUE` is the °C between `5` and `30`. To read send a message to `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"occupied_heating_setpoint": ""}`.
- `local_temperature`: Current temperature measured on the device (in °C). To read send a message to `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"local_temperature": ""}`.
- `system_mode`: Mode of this device. To control publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"system_mode": "VALUE"}` where `VALUE` is one of: `off`, `auto`, `heat`. To read send a message to `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"system_mode": ""}`.
- `running_state`: The current running state. Possible values are: `idle`, `heat`. To read send a message to `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"running_state": ""}`.
- `local_temperature_calibration`: Offset to add/subtract to the local temperature. To control publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"local_temperature_calibration": VALUE}.`To read send a message to `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"local_temperature": ""}`.The minimal value is `-10` and the maximum value is `10` with a step size of `0.2`.

### Battery (numeric)
Remaining battery in %.
Value can be found in the published state on the `battery` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"battery": ""}`.
It's not possible to write (`/set`) this value.
The minimal value is `0` and the maximum value is `100`.
The unit of this value is `%`.

### Fault status (text)
Reports the current device fault condition..
Value can be found in the published state on the `fault_status` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"fault_status": ""}`.
It's not possible to write (`/set`) this value.

### Screen orientation (enum)
Select the display orientation..
Value can be found in the published state on the `screen_orientation` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"screen_orientation": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"screen_orientation": "VALUE"}`.
The possible values are: `standard`, `flipped`.

### Child lock (binary)
Enables/disables physical input on the device.
Value can be found in the published state on the `child_lock` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"child_lock": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"child_lock": "VALUE"}`.
If value equals `LOCK` child lock is ON, if `UNLOCK` OFF.

### Open window (binary)
Automatically turns off the radiator when local temperature drops by more than 1.5°C in 5 minutes..
Value can be found in the published state on the `open_window` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"open_window": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"open_window": "VALUE"}`.
If value equals `ON` open window is ON, if `OFF` OFF.

### Frost protection temperature (numeric)
Minimum temperature at which to automatically turn on the radiator to prevent freezing..
Value can be found in the published state on the `frost_protection_temperature` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"frost_protection_temperature": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"frost_protection_temperature": VALUE}`.
The minimal value is `5` and the maximum value is `15`.
The unit of this value is `°C`.

### Temperature sensor (enum)
Select the temperature source used for control.local_temperature: Uses the built-in sensor.remote_temperature: Uses the external temperature sensor.remote_source_offline: The external sensor is offline, so the device automatically uses the built-in sensor.When the external sensor reconnects, the device reports 0x03 and switches back to the external temperature sensor..
Value can be found in the published state on the `temperature_sensor_select` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"temperature_sensor_select": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"temperature_sensor_select": "VALUE"}`.
The possible values are: `local_temperature`, `remote_temperature`, `remote_source_offline`.

### External temperature (numeric)
The value of an external temperature sensor. Note: synchronisation of this value with the external temperature sensor needs to happen outside of Zigbee2MQTT..
Value can be found in the published state on the `external_temperature_input` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"external_temperature_input": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"external_temperature_input": VALUE}`.
The minimal value is `0` and the maximum value is `99.9`.
The unit of this value is `°C`.

### External temperature input 1 (numeric)
The value of an external temperature sensor. Note: synchronisation of this value with the external temperature sensor needs to happen outside of Zigbee2MQTT..
Value can be found in the published state on the `external_temperature_input_1` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"external_temperature_input_1": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"external_temperature_input_1": VALUE}`.
The minimal value is `0` and the maximum value is `99.9`.
The unit of this value is `°C`.

### External temperature input 1 state (enum)
Select the temperature source state used for control. unbound: The external sensor is not bound. online: Uses the external temperature sensor. offline: The external sensor is offline. restored: The external sensor has reconnected..
Value can be found in the published state on the `external_temperature_input_1_state` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"external_temperature_input_1_state": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"external_temperature_input_1_state": "VALUE"}`.
The possible values are: `unbound`, `online`, `offline`, `restored`.

### External temperature input 2 (numeric)
The value of an external temperature sensor. Note: synchronisation of this value with the external temperature sensor needs to happen outside of Zigbee2MQTT..
Value can be found in the published state on the `external_temperature_input_2` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"external_temperature_input_2": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"external_temperature_input_2": VALUE}`.
The minimal value is `0` and the maximum value is `99.9`.
The unit of this value is `°C`.

### External temperature input 2 state (enum)
Select the temperature source state used for control. unbound: The external sensor is not bound. online: Uses the external temperature sensor. offline: The external sensor is offline. restored: The external sensor has reconnected..
Value can be found in the published state on the `external_temperature_input_2_state` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"external_temperature_input_2_state": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"external_temperature_input_2_state": "VALUE"}`.
The possible values are: `unbound`, `online`, `offline`, `restored`.

### External temperature input 3 (numeric)
The value of an external temperature sensor. Note: synchronisation of this value with the external temperature sensor needs to happen outside of Zigbee2MQTT..
Value can be found in the published state on the `external_temperature_input_3` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"external_temperature_input_3": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"external_temperature_input_3": VALUE}`.
The minimal value is `0` and the maximum value is `99.9`.
The unit of this value is `°C`.

### External temperature input 3 state (enum)
Select the temperature source state used for control. unbound: The external sensor is not bound. online: Uses the external temperature sensor. offline: The external sensor is offline. restored: The external sensor has reconnected..
Value can be found in the published state on the `external_temperature_input_3_state` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"external_temperature_input_3_state": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"external_temperature_input_3_state": "VALUE"}`.
The possible values are: `unbound`, `online`, `offline`, `restored`.

### External temperature input 4 (numeric)
The value of an external temperature sensor. Note: synchronisation of this value with the external temperature sensor needs to happen outside of Zigbee2MQTT..
Value can be found in the published state on the `external_temperature_input_4` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"external_temperature_input_4": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"external_temperature_input_4": VALUE}`.
The minimal value is `0` and the maximum value is `99.9`.
The unit of this value is `°C`.

### External temperature input 4 state (enum)
Select the temperature source state used for control. unbound: The external sensor is not bound. online: Uses the external temperature sensor. offline: The external sensor is offline. restored: The external sensor has reconnected..
Value can be found in the published state on the `external_temperature_input_4_state` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"external_temperature_input_4_state": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"external_temperature_input_4_state": "VALUE"}`.
The possible values are: `unbound`, `online`, `offline`, `restored`.

### External temperature input 5 (numeric)
The value of an external temperature sensor. Note: synchronisation of this value with the external temperature sensor needs to happen outside of Zigbee2MQTT..
Value can be found in the published state on the `external_temperature_input_5` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"external_temperature_input_5": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"external_temperature_input_5": VALUE}`.
The minimal value is `0` and the maximum value is `99.9`.
The unit of this value is `°C`.

### External temperature input 5 state (enum)
Select the temperature source state used for control. unbound: The external sensor is not bound. online: Uses the external temperature sensor. offline: The external sensor is offline. restored: The external sensor has reconnected..
Value can be found in the published state on the `external_temperature_input_5_state` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"external_temperature_input_5_state": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"external_temperature_input_5_state": "VALUE"}`.
The possible values are: `unbound`, `online`, `offline`, `restored`.

### Device work mode (enum)
Operating mode reported by the device..
Value can be found in the published state on the `device_work_mode` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"device_work_mode": ""}`.
It's not possible to write (`/set`) this value.
The possible values are: `frost_protection`, `manual`, `schedule`, `temporary_manual`, `holiday`, `direct_control`.

### Idle steps (numeric)
Number of steps used for calibration (no-load steps).
Value can be found in the published state on the `idle_steps` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"idle_steps": ""}`.
It's not possible to write (`/set`) this value.

### Closing steps (numeric)
Number of steps it takes to close the valve.
Value can be found in the published state on the `closing_steps` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"closing_steps": ""}`.
It's not possible to write (`/set`) this value.

### Valve opening limit voltage (numeric)
Valve opening limit voltage.
Value can be found in the published state on the `valve_opening_limit_voltage` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"valve_opening_limit_voltage": ""}`.
It's not possible to write (`/set`) this value.
The unit of this value is `mV`.

### Valve closing limit voltage (numeric)
Valve closing limit voltage.
Value can be found in the published state on the `valve_closing_limit_voltage` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"valve_closing_limit_voltage": ""}`.
It's not possible to write (`/set`) this value.
The unit of this value is `mV`.

### Valve motor running voltage (numeric)
Valve motor running voltage.
Value can be found in the published state on the `valve_motor_running_voltage` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"valve_motor_running_voltage": ""}`.
It's not possible to write (`/set`) this value.
The unit of this value is `mV`.

### Heating valve position (numeric)
Valve opening percentage during heating..
Value can be found in the published state on the `heating_valve_position` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"heating_valve_position": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"heating_valve_position": VALUE}`.
The minimal value is `0` and the maximum value is `100`.
The unit of this value is `%`.

### Idle valve position (numeric)
Valve opening percentage when not heating.Recommended: set the heating valve position higher than the idle valve position..
Value can be found in the published state on the `idle_valve_position` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"idle_valve_position": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"idle_valve_position": VALUE}`.
The minimal value is `0` and the maximum value is `100`.
The unit of this value is `%`.

### Temperature accuracy (numeric)
Temperature control accuracy. The range is -0.2 ~ -1°C, with an interval of 0.2, and the default is -1. If the temperature control accuracy is selected as -1°C (default value) and the target temperature is 26 degrees, then TRV-ZBL will close the valve when the room temperature reaches 26 degrees and open the valve at 25 degrees. If -0.4°C is chosen as the temperature control accuracy, then the valve will close when the room temperature reaches 26 degrees and open at 25.6 degrees. .
Value can be found in the published state on the `temperature_accuracy` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"temperature_accuracy": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"temperature_accuracy": VALUE}`.
The minimal value is `-1` and the maximum value is `-0.2`.
The unit of this value is `°C`.

### Smart temperature control (binary)
Enable adaptive valve control using a PID algorithm. When enabled, "Valve Opening Percentage" and "Temperature Accuracy" are unavailable..
Value can be found in the published state on the `smart_temperature_control` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"smart_temperature_control": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"smart_temperature_control": "VALUE"}`.
If value equals `ON` smart temperature control is ON, if `OFF` OFF.

### Temporary mode mode (enum)
Temporary mode: Boost heats at 30°C; Timer uses a custom temperature and duration..
Value can be found in the published state on the `temporary_mode_mode` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"temporary_mode_mode": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"temporary_mode_mode": "VALUE"}`.
The possible values are: `disabled`, `timer`, `boost`.

### Temporary mode duration (numeric)
Boost Mode: Sets maximum TRV temperature for up to 180 minutes. Timer Mode: Customizes temperature and duration, up to 24 hours..
Value can be found in the published state on the `temporary_mode_duration` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"temporary_mode_duration": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"temporary_mode_duration": VALUE}`.
The minimal value is `1` and the maximum value is `1440`.
The unit of this value is `minutes`.

### Temporary mode target temperature (numeric)
Target temperature used in timer mode..
Value can be found in the published state on the `temporary_mode_target_temperature` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"temporary_mode_target_temperature": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"temporary_mode_target_temperature": VALUE}`.
The minimal value is `5` and the maximum value is `30`.
The unit of this value is `°C`.

### Low battery valve state (enum)
Fixed valve opening percentage used when the battery is too low to operate..
Value can be found in the published state on the `low_battery_valve_state` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"low_battery_valve_state": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"low_battery_valve_state": "VALUE"}`.
The possible values are: `close`, `open_30`.

### Weekly schedule active group (enum)
The schedule group currently used in Auto mode..
Value can be found in the published state on the `schedule_active_group` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"schedule_active_group": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"schedule_active_group": "VALUE"}`.
The possible values are: `1`, `2`, `3`.

### Weekly schedule edit group (enum)
Select the schedule group to view or edit its weekly schedule settings..
Value can be found in the published state on the `schedule_group_to_edit` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"schedule_group_to_edit": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"schedule_group_to_edit": "VALUE"}`.
The possible values are: `1`, `2`, `3`.

### Weekly schedule sunday (text)
The preset heating schedule to use when the system mode is set to "auto" (indicated with ⏲ on the TRV). Up to 12 transitions can be defined per day, where a transition is expressed in the format 'HH:mm/temperature', each separated by a space. The first transition for each day must start at 00:00 and the valid temperature range is 5-30°C (in 0.5°C steps). The temperature will be set at the time of the first transition until the time of the next transition, e.g. '04:00/20 10:00/25' will result in the temperature being set to 20°C at 04:00 until 10:00, when it will change to 25°C..
Value can be found in the published state on the `weekly_schedule_sunday` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"weekly_schedule_sunday": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"weekly_schedule_sunday": "VALUE"}`.

### Weekly schedule monday (text)
The preset heating schedule to use when the system mode is set to "auto" (indicated with ⏲ on the TRV). Up to 12 transitions can be defined per day, where a transition is expressed in the format 'HH:mm/temperature', each separated by a space. The first transition for each day must start at 00:00 and the valid temperature range is 5-30°C (in 0.5°C steps). The temperature will be set at the time of the first transition until the time of the next transition, e.g. '04:00/20 10:00/25' will result in the temperature being set to 20°C at 04:00 until 10:00, when it will change to 25°C..
Value can be found in the published state on the `weekly_schedule_monday` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"weekly_schedule_monday": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"weekly_schedule_monday": "VALUE"}`.

### Weekly schedule tuesday (text)
The preset heating schedule to use when the system mode is set to "auto" (indicated with ⏲ on the TRV). Up to 12 transitions can be defined per day, where a transition is expressed in the format 'HH:mm/temperature', each separated by a space. The first transition for each day must start at 00:00 and the valid temperature range is 5-30°C (in 0.5°C steps). The temperature will be set at the time of the first transition until the time of the next transition, e.g. '04:00/20 10:00/25' will result in the temperature being set to 20°C at 04:00 until 10:00, when it will change to 25°C..
Value can be found in the published state on the `weekly_schedule_tuesday` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"weekly_schedule_tuesday": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"weekly_schedule_tuesday": "VALUE"}`.

### Weekly schedule wednesday (text)
The preset heating schedule to use when the system mode is set to "auto" (indicated with ⏲ on the TRV). Up to 12 transitions can be defined per day, where a transition is expressed in the format 'HH:mm/temperature', each separated by a space. The first transition for each day must start at 00:00 and the valid temperature range is 5-30°C (in 0.5°C steps). The temperature will be set at the time of the first transition until the time of the next transition, e.g. '04:00/20 10:00/25' will result in the temperature being set to 20°C at 04:00 until 10:00, when it will change to 25°C..
Value can be found in the published state on the `weekly_schedule_wednesday` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"weekly_schedule_wednesday": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"weekly_schedule_wednesday": "VALUE"}`.

### Weekly schedule thursday (text)
The preset heating schedule to use when the system mode is set to "auto" (indicated with ⏲ on the TRV). Up to 12 transitions can be defined per day, where a transition is expressed in the format 'HH:mm/temperature', each separated by a space. The first transition for each day must start at 00:00 and the valid temperature range is 5-30°C (in 0.5°C steps). The temperature will be set at the time of the first transition until the time of the next transition, e.g. '04:00/20 10:00/25' will result in the temperature being set to 20°C at 04:00 until 10:00, when it will change to 25°C..
Value can be found in the published state on the `weekly_schedule_thursday` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"weekly_schedule_thursday": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"weekly_schedule_thursday": "VALUE"}`.

### Weekly schedule friday (text)
The preset heating schedule to use when the system mode is set to "auto" (indicated with ⏲ on the TRV). Up to 12 transitions can be defined per day, where a transition is expressed in the format 'HH:mm/temperature', each separated by a space. The first transition for each day must start at 00:00 and the valid temperature range is 5-30°C (in 0.5°C steps). The temperature will be set at the time of the first transition until the time of the next transition, e.g. '04:00/20 10:00/25' will result in the temperature being set to 20°C at 04:00 until 10:00, when it will change to 25°C..
Value can be found in the published state on the `weekly_schedule_friday` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"weekly_schedule_friday": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"weekly_schedule_friday": "VALUE"}`.

### Weekly schedule saturday (text)
The preset heating schedule to use when the system mode is set to "auto" (indicated with ⏲ on the TRV). Up to 12 transitions can be defined per day, where a transition is expressed in the format 'HH:mm/temperature', each separated by a space. The first transition for each day must start at 00:00 and the valid temperature range is 5-30°C (in 0.5°C steps). The temperature will be set at the time of the first transition until the time of the next transition, e.g. '04:00/20 10:00/25' will result in the temperature being set to 20°C at 04:00 until 10:00, when it will change to 25°C..
Value can be found in the published state on the `weekly_schedule_saturday` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"weekly_schedule_saturday": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"weekly_schedule_saturday": "VALUE"}`.

### Thermostat Linkage (binary)
Enables or disables target temperature linkage with the thermostat..
Value can be found in the published state on the `remote_temperature_linkage` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"remote_temperature_linkage": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"remote_temperature_linkage": "VALUE"}`.
If value equals `ON` thermostat Linkage is ON, if `OFF` OFF.

### Thermostat Linkage Target Temperature (numeric)
Target temperature received from the thermostat while linkage is enabled..
Value can be found in the published state on the `remote_setpoint_temperature` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"remote_setpoint_temperature": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"remote_setpoint_temperature": VALUE}`.
The minimal value is `5` and the maximum value is `30`.
The unit of this value is `°C`.

### Open window detected (binary)
Indicates whether open window detection was triggered..
Value can be found in the published state on the `open_window_detected` property.
It's not possible to read (`/get`) or write (`/set`) this value.
If value equals `true` open window detected is ON, if `false` OFF.

### Heat percentage hour (numeric)
Heating percentage over the last hour.
Value can be found in the published state on the `heat_percentage_hour` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"heat_percentage_hour": ""}`.
It's not possible to write (`/set`) this value.
The minimal value is `0` and the maximum value is `100`.
The unit of this value is `%`.

### Valve travel calibration (enum)
Calibrates the valve travel range to ensure accurate opening and closing control..
Value will **not** be published in the state.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"valve_travel_calibration": "VALUE"}`.
The possible values are: `calibrate`.

### Valve opening (numeric)
Current valve opening percentage..
Value can be found in the published state on the `valve_opening` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"valve_opening": ""}`.
It's not possible to write (`/set`) this value.
The minimal value is `0` and the maximum value is `100`.
The unit of this value is `%`.

### Night mode (binary)
Reduce screen brightness during the scheduled period..
Value can be found in the published state on the `night_mode` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"night_mode": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"night_mode": "VALUE"}`.
If value equals `enable` night mode is ON, if `disable` OFF.

### Night mode period (text)
Period during which night mode brightness is used. Format: HH:mm-HH:mm, e.g. 00:00-06:00..
Value can be found in the published state on the `night_mode_period` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"night_mode_period": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"night_mode_period": "VALUE"}`.

### Holiday mode (binary)
When enabled, the thermostat applies your holiday heating settings at the scheduled start time and resumes normal heating control at the scheduled end time. The thermostat screen displays HO while holiday mode is active..
Value can be found in the published state on the `holiday_enabled` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"holiday_enabled": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"holiday_enabled": VALUE}`.
If value equals `true` holiday mode is ON, if `false` OFF.

### Holiday begin time (text)
Enter the local date and time when Holiday mode starts (YYYY-MM-DDTHH:mm)..
Value can be found in the published state on the `holiday_start_time` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"holiday_start_time": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"holiday_start_time": "VALUE"}`.

### Holiday end time (text)
Enter the local date and time when Holiday mode ends (YYYY-MM-DDTHH:mm). The end time must be after the start time..
Value can be found in the published state on the `holiday_end_time` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"holiday_end_time": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"holiday_end_time": "VALUE"}`.

### Holiday mode heating behavior (enum)
Heating behavior during the holiday..
Value can be found in the published state on the `holiday_mode` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"holiday_mode": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"holiday_mode": "VALUE"}`.
The possible values are: `target_temperature`, `off`, `open`.

### Holiday mode target temperature (numeric)
Set the temperature to maintain during the holiday.
Value can be found in the published state on the `holiday_target_temperature` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"holiday_target_temperature": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"holiday_target_temperature": VALUE}`.
The minimal value is `5` and the maximum value is `30`.
The unit of this value is `°C`.

### Valve direct control (binary)
Enable or disable direct valve control. The default opening is 50% and duration is permanent..
Value can be found in the published state on the `direct_control_enable` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"direct_control_enable": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"direct_control_enable": VALUE}`.
If value equals `true` valve direct control is ON, if `false` OFF.

### Valve direct control duration (numeric)
Direct control duration in minutes: 0 means permanent (default), or set 1 to 1440. Changes are saved while off and sent immediately while on..
Value can be found in the published state on the `duration_time` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"duration_time": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"duration_time": VALUE}`.
The minimal value is `0` and the maximum value is `1439`.
The unit of this value is `min`.

### Valve direct control opening (numeric)
Target valve opening. Changes are saved while direct control is off and sent immediately while it is on. Default: 50%..
Value can be found in the published state on the `valve_direct_control_target` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"valve_direct_control_target": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"valve_direct_control_target": VALUE}`.
The minimal value is `0` and the maximum value is `100`.
The unit of this value is `%`.

### Motor travel calibration status (text)
Motor travel calibration status.
Value can be found in the published state on the `motor_travel_calibration_status` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"motor_travel_calibration_status": ""}`.
It's not possible to write (`/set`) this value.

