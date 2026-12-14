---
title: "Tuya TS0601_water_valve control via MQTT"
description: "Integrate your Tuya TS0601_water_valve via Zigbee2MQTT with whatever smart home infrastructure you are using without the vendor's bridge or gateway."
addedAt: 2025-08-01T15:19:08
pageClass: device-page
---

<!-- !!!! -->
<!-- ATTENTION: This file is auto-generated through docgen! -->
<!-- You can only edit the "Notes"-Section between the two comment lines "Notes BEGIN" and "Notes END". -->
<!-- Do not use h1 or h2 heading within "## Notes"-Section. -->
<!-- !!!! -->

# Tuya TS0601_water_valve

|     |     |
|-----|-----|
| Model | TS0601_water_valve  |
| Vendor  | [Tuya](/supported-devices/#v=Tuya)  |
| Description | Ultrasonic water meter valve |
| Exposes | switch (state), water_consumed, reverse_water_consumed, month_consumption, daily_consumption, flow_rate, auto_clean, temperature, voltage, meter_id, faults, report_period |
| Picture | ![Tuya TS0601_water_valve](https://www.zigbee2mqtt.io/images/devices/TS0601_water_valve.png) |



<!-- Notes BEGIN: You can edit here. Add "## Notes" headline if not already present. -->
## Notes

### Pairing
Entering pairing mode requires 19 steps. Follow the user manual:

![TS0601_water_valve_pairing.png](../../docs/images/TS0601_water_valve_pairing.png)
<!-- Notes END: Do not edit below this line -->



## Options
*[How to use device type specific configuration](../guide/configuration/devices-groups.md#specific-device-options)*

* `water_consumed_precision`: Number of digits after decimal point for water_consumed, takes into effect on next report of device. This option can only decrease the precision, not increase it. The value must be a number with a minimum value of `0` and with a maximum value of `3`

* `water_consumed_calibration`: Calibrates the water_consumed value (absolute offset), takes into effect on next report of device. The value must be a number.

* `month_consumption_precision`: Number of digits after decimal point for month_consumption, takes into effect on next report of device. This option can only decrease the precision, not increase it. The value must be a number with a minimum value of `0` and with a maximum value of `3`

* `month_consumption_calibration`: Calibrates the month_consumption value (absolute offset), takes into effect on next report of device. The value must be a number.

* `daily_consumption_precision`: Number of digits after decimal point for daily_consumption, takes into effect on next report of device. This option can only decrease the precision, not increase it. The value must be a number with a minimum value of `0` and with a maximum value of `3`

* `daily_consumption_calibration`: Calibrates the daily_consumption value (absolute offset), takes into effect on next report of device. The value must be a number.

* `flow_rate_precision`: Number of digits after decimal point for flow_rate, takes into effect on next report of device. This option can only decrease the precision, not increase it. The value must be a number with a minimum value of `0` and with a maximum value of `3`

* `flow_rate_calibration`: Calibrates the flow_rate value (absolute offset), takes into effect on next report of device. The value must be a number.

* `reverse_water_consumed_precision`: Number of digits after decimal point for reverse_water_consumed, takes into effect on next report of device. This option can only decrease the precision, not increase it. The value must be a number with a minimum value of `0` and with a maximum value of `3`

* `reverse_water_consumed_calibration`: Calibrates the reverse_water_consumed value (absolute offset), takes into effect on next report of device. The value must be a number.

* `temperature_precision`: Number of digits after decimal point for temperature, takes into effect on next report of device. This option can only decrease the precision, not increase it. The value must be a number with a minimum value of `0` and with a maximum value of `3`

* `temperature_calibration`: Calibrates the temperature value (absolute offset), takes into effect on next report of device. The value must be a number.

* `time_start`: Reply to Tuya-specific time synchronization requests: "1970" - Reply with seconds since 1970/01/01 (recommended, should stop the device from asking), "2000" - Reply with seconds since 2000/01/01 (use if the weekday is wrong with 1970), "off" - Don't reply (use if replying causes too much traffic). Default for this device: "off". The value must be one of `1970`, `2000`, `off`

* `temperature_calibration`: Calibrates the temperature value (absolute offset), takes into effect on next report of device. The value must be a number.

* `temperature_precision`: Number of digits after decimal point for temperature, takes into effect on next report of device. This option can only decrease the precision, not increase it. The value must be a number with a minimum value of `0` and with a maximum value of `3`


## Exposes

### Switch 
The current state of this switch is in the published state under the `state` property (value is `ON` or `OFF`).
To control this switch publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"state": "ON"}`, `{"state": "OFF"}` or `{"state": "TOGGLE"}`.
It's not possible to read (`/get`) this value.

### Water consumed (numeric)
Total water consumption.
Value can be found in the published state on the `water_consumed` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The unit of this value is `L`.

### Reverse water consumed (numeric)
Total reverse water consumption.
Value can be found in the published state on the `reverse_water_consumed` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The unit of this value is `L`.

### Month consumption (numeric)
month consumption.
Value can be found in the published state on the `month_consumption` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The unit of this value is `L`.

### Daily consumption (numeric)
daily consumption.
Value can be found in the published state on the `daily_consumption` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The unit of this value is `L`.

### Flow rate (numeric)
Instantaneous water flow rate.
Value can be found in the published state on the `flow_rate` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The unit of this value is `L/h`.

### Auto clean (binary)
Auto clean.
Value can be found in the published state on the `auto_clean` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"auto_clean": "VALUE"}`.
If value equals `ON` auto clean is ON, if `OFF` OFF.

### Temperature (numeric)
Measured temperature value.
Value can be found in the published state on the `temperature` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The unit of this value is `°C`.

### Voltage (numeric)
Voltage of the battery in millivolts.
Value can be found in the published state on the `voltage` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The unit of this value is `mV`.

### Meter id (text)
Meter identification number.
Value can be found in the published state on the `meter_id` property.
It's not possible to read (`/get`) or write (`/set`) this value.

### Faults (text)
Active fault status.
Value can be found in the published state on the `faults` property.
It's not possible to read (`/get`) or write (`/set`) this value.

### Report period (enum)
Report period.
Value can be found in the published state on the `report_period` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"report_period": "VALUE"}`.
The possible values are: `1h`, `2h`, `3h`, `4h`, `6h`, `8h`, `12h`, `24h`.

