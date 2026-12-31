---
title: "Excellux EZ-L09TDS control via MQTT"
description: "Integrate your Excellux EZ-L09TDS via Zigbee2MQTT with whatever smart home infrastructure you are using without the vendor's bridge or gateway."
addedAt: 2026-12-31T16:51:50.136Z
pageClass: device-page
---

<!-- !!!! -->
<!-- ATTENTION: This file is auto-generated through docgen! -->
<!-- You can only edit the "Notes"-Section between the two comment lines "Notes BEGIN" and "Notes END". -->
<!-- Do not use h1 or h2 heading within "## Notes"-Section. -->
<!-- !!!! -->

# Excellux EZ-L09TDS

|     |     |
|-----|-----|
| Model | EZ-L09TDS  |
| Vendor  | [Excellux](/supported-devices/#v=Excellux)  |
| Description | Temperature and humidity sensor with screen and TDS probe |
| Exposes | battery, temperature, humidity, probe_temperature, ec, tds, salinity, temperature_calibration, humidity_calibration, probe_temperature_calibration, ec_calibration, temperature_unit, display_probe_parameters |
| Picture | ![Excellux EZ-L09TDS](https://www.zigbee2mqtt.io/images/devices/EZ-L09TDS.png) |



<!-- Notes BEGIN: You can edit here. Add "## Notes" headline if not already present. -->


<!-- Notes END: Do not edit below this line -->



## Options
*[How to use device type specific configuration](../guide/configuration/devices-groups.md#specific-device-options)*

* `time_start`: Reply to Tuya-specific time synchronization requests: "1970" - Reply with seconds since 1970/01/01 (recommended, should stop the device from asking), "2000" - Reply with seconds since 2000/01/01 (use if the weekday is wrong with 1970), "off" - Don't reply (use if replying causes too much traffic). Default for this device: "off". The value must be one of `1970`, `2000`, `off`

* `temperature_calibration`: Calibrates the temperature value (absolute offset), takes into effect on next report of device. The value must be a number.

* `temperature_precision`: Number of digits after decimal point for temperature, takes into effect on next report of device. This option can only decrease the precision, not increase it. The value must be a number with a minimum value of `0` and with a maximum value of `3`

* `humidity_calibration`: Calibrates the humidity value (absolute offset), takes into effect on next report of device. The value must be a number.

* `humidity_precision`: Number of digits after decimal point for humidity, takes into effect on next report of device. This option can only decrease the precision, not increase it. The value must be a number with a minimum value of `0` and with a maximum value of `3`


## Exposes

### Battery (numeric)
Remaining battery in %, can take up to 24 hours before reported.
Value can be found in the published state on the `battery` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The minimal value is `0` and the maximum value is `100`.
The unit of this value is `%`.

### Temperature (numeric)
Measured temperature value.
Value can be found in the published state on the `temperature` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The unit of this value is `°C`.

### Humidity (numeric)
Measured relative humidity.
Value can be found in the published state on the `humidity` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The unit of this value is `%`.

### Probe temperature (numeric)
Measured probe temperature.
Value can be found in the published state on the `probe_temperature` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The unit of this value is `°C`.

### Ec (numeric)
Electrical conductivity at 25°C.
Value can be found in the published state on the `ec` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The unit of this value is `μS/cm`.

### Tds (numeric)
Total dissolved solids.
Value can be found in the published state on the `tds` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The unit of this value is `ppm`.

### Salinity (numeric)
Salinity.
Value can be found in the published state on the `salinity` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The unit of this value is `‰`.

### Temperature calibration (numeric)
Temperature calibration.
Value can be found in the published state on the `temperature_calibration` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"temperature_calibration": VALUE}`.
The minimal value is `-2` and the maximum value is `2`.
The unit of this value is `°C`.

### Humidity calibration (numeric)
Humidity calibration.
Value can be found in the published state on the `humidity_calibration` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"humidity_calibration": VALUE}`.
The minimal value is `-10` and the maximum value is `10`.
The unit of this value is `%`.

### Probe temperature calibration (numeric)
Probe temperature calibration.
Value can be found in the published state on the `probe_temperature_calibration` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"probe_temperature_calibration": VALUE}`.
The minimal value is `-2` and the maximum value is `2`.
The unit of this value is `°C`.

### Ec calibration (numeric)
EC calibration coefficient.
Value can be found in the published state on the `ec_calibration` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"ec_calibration": VALUE}`.
The minimal value is `0.2` and the maximum value is `2`.

### Temperature unit (enum)
Temperature unit.
Value can be found in the published state on the `temperature_unit` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"temperature_unit": "VALUE"}`.
The possible values are: `celsius`, `fahrenheit`.

### Display probe parameters (enum)
Probe parameters shown on the screen, cyclic alternates between them.
Value can be found in the published state on the `display_probe_parameters` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"display_probe_parameters": "VALUE"}`.
The possible values are: `cyclic`, `temperature`, `ec`, `tds`, `temperature_ec`, `temperature_tds`, `ec_tds`.

