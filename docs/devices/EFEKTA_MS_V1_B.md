---
title: "EFEKTA EFEKTA_MS_V1_B control via MQTT"
description: "Integrate your EFEKTA EFEKTA_MS_V1_B via Zigbee2MQTT with whatever smart home infrastructure you are using without the vendor's bridge or gateway."
addedAt: 2026-12-31T16:51:17.960Z
pageClass: device-page
---

<!-- !!!! -->
<!-- ATTENTION: This file is auto-generated through docgen! -->
<!-- You can only edit the "Notes"-Section between the two comment lines "Notes BEGIN" and "Notes END". -->
<!-- Do not use h1 or h2 heading within "## Notes"-Section. -->
<!-- !!!! -->

# EFEKTA EFEKTA_MS_V1_B

|     |     |
|-----|-----|
| Model | EFEKTA_MS_V1_B  |
| Vendor  | [EFEKTA](/supported-devices/#v=EFEKTA)  |
| Description | EFEKTA MS V1 B — 13-in-1 multi-sensor for air quality, climate, light |
| Exposes | identify, co2, pm1, pm25, pm10, tvoc, temperature, dew_point, air_enthalpy, humidity, absolute_humidity, vpd, illuminance, pressure, lifetime, reporting_interval, comparison_previous_data, temperature_offset, humidity_offset, lux_factor, forced_recalibration, manual_forced_recalibration, automatic_self_calibration, factory_reset_co2, pm_sensor_on, invert_gas, enable_co2_gas, high_co2_gas, low_co2_gas, enable_pm25, high_pm25, low_pm25, enable_tvoc, high_tvoc, low_tvoc, invert_illuminance_control, enable_illuminance_control, high_illuminance, low_illuminance, invert_temperature_control, enable_temperature_control, high_temperature, low_temperature, invert_humidity_control, enable_humidity_control, high_humidity, low_humidity |
| Picture | ![EFEKTA EFEKTA_MS_V1_B](https://www.zigbee2mqtt.io/images/devices/EFEKTA_MS_V1_B.png) |



<!-- Notes BEGIN: You can edit here. Add "## Notes" headline if not already present. -->


<!-- Notes END: Do not edit below this line -->


## OTA updates
This device supports OTA updates, for more information see [OTA updates](../guide/usage/ota_updates.md).


## Options
*[How to use device type specific configuration](../guide/configuration/devices-groups.md#specific-device-options)*

* `co2_calibration`: Calibrates the co2 value (absolute offset), takes into effect on next report of device. The value must be a number.

* `pm25_calibration`: Calibrates the pm25 value (absolute offset), takes into effect on next report of device. The value must be a number.

* `temperature_calibration`: Calibrates the temperature value (absolute offset), takes into effect on next report of device. The value must be a number.

* `temperature_precision`: Number of digits after decimal point for temperature, takes into effect on next report of device. This option can only decrease the precision, not increase it. The value must be a number with a minimum value of `0` and with a maximum value of `3`

* `humidity_calibration`: Calibrates the humidity value (absolute offset), takes into effect on next report of device. The value must be a number.

* `humidity_precision`: Number of digits after decimal point for humidity, takes into effect on next report of device. This option can only decrease the precision, not increase it. The value must be a number with a minimum value of `0` and with a maximum value of `3`

* `illuminance_calibration`: Calibrates the illuminance value (percentual offset), takes into effect on next report of device. The value must be a number.

* `pressure_calibration`: Calibrates the pressure value (absolute offset), takes into effect on next report of device. The value must be a number.

* `pressure_precision`: Number of digits after decimal point for pressure, takes into effect on next report of device. This option can only decrease the precision, not increase it. The value must be a number with a minimum value of `0` and with a maximum value of `3`

* `identify_timeout`: Sets the duration of the identification procedure in seconds (i.e., how long the device would flash).The value ranges from 1 to 30 seconds (default: 3). The value must be a number with a minimum value of `1` and with a maximum value of `30`

* `illuminance_raw`: Expose the raw illuminance value. The value must be `true` or `false`


## Exposes

### Identify (enum)
Initiate device identification.
Value will **not** be published in the state.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"identify": "VALUE"}`.
The possible values are: `identify`.

### CO2 (numeric)
Measured value.
Value can be found in the published state on the `co2` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The unit of this value is `ppm`.

### Pm1 (numeric)
Measured PM1.0 (particulate matter) concentration.
Value can be found in the published state on the `pm1` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The unit of this value is `µg/m³`.

### Pm25 (numeric)
Measured PM2.5 (particulate matter) concentration.
Value can be found in the published state on the `pm25` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The unit of this value is `µg/m³`.

### Pm10 (numeric)
Measured PM10.0 (particulate matter) concentration.
Value can be found in the published state on the `pm10` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The unit of this value is `µg/m³`.

### Tvoc (numeric)
TVOC.
Value can be found in the published state on the `tvoc` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The unit of this value is `ppb`.

### Temperature (numeric)
Measured temperature value.
Value can be found in the published state on the `temperature` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The unit of this value is `°C`.

### Dew point (numeric)
Dew point calculated from built-in sensor.
Value can be found in the published state on the `dew_point` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The unit of this value is `°C`.

### Air enthalpy (numeric)
Air enthalpy derived from built-in sensor.
Value can be found in the published state on the `air_enthalpy` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The unit of this value is `kJ/kg`.

### Humidity (numeric)
Measured relative humidity.
Value can be found in the published state on the `humidity` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The unit of this value is `%`.

### Absolute humidity (numeric)
Absolute humidity calculated from built-in sensor.
Value can be found in the published state on the `absolute_humidity` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The unit of this value is `g/m³`.

### Vpd (numeric)
Vapor Pressure Deficit (VPD) from built-in sensor.
Value can be found in the published state on the `vpd` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The unit of this value is `kPa`.

### Illuminance (numeric)
Measured illuminance. 0 = too low to be measured.
Value can be found in the published state on the `illuminance` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The unit of this value is `lx`.

### Pressure (numeric)
Pressure in kPa.
Value can be found in the published state on the `pressure` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The unit of this value is `kPa`.

### Lifetime (numeric)
Uptime.
Value can be found in the published state on the `lifetime` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The unit of this value is `Hours`.

### Reporting interval (numeric)
Setting the time in minutes, by default 10 seconds.
Value can be found in the published state on the `reporting_interval` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"reporting_interval": VALUE}`.
The minimal value is `10` and the maximum value is `300`.
The unit of this value is `sec`.

### Comparison previous data (binary)
Enable сontrol of comparison with previous data.
Value can be found in the published state on the `comparison_previous_data` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"comparison_previous_data": "VALUE"}`.
If value equals `ON` comparison previous data is ON, if `OFF` OFF.

### Temperature offset (numeric)
Adjust temperature.
Value can be found in the published state on the `temperature_offset` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"temperature_offset": VALUE}`.
The minimal value is `-50` and the maximum value is `50`.
The unit of this value is `°C`.

### Humidity offset (numeric)
Adjust humidity.
Value can be found in the published state on the `humidity_offset` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"humidity_offset": VALUE}`.
The minimal value is `-50` and the maximum value is `50`.
The unit of this value is `%`.

### Lux factor (numeric)
Lux factor.
Value can be found in the published state on the `lux_factor` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"lux_factor": VALUE}`.
The minimal value is `0.1` and the maximum value is `30`.

### Forced recalibration (binary)
Start FRC (Perform Forced Recalibration of the CO2 Sensor).
Value can be found in the published state on the `forced_recalibration` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"forced_recalibration": "VALUE"}`.
If value equals `ON` forced recalibration is ON, if `OFF` OFF.

### Manual forced recalibration (numeric)
Start Manual FRC (Perform Forced Recalibration of the CO2 Sensor).
Value can be found in the published state on the `manual_forced_recalibration` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"manual_forced_recalibration": VALUE}`.
The minimal value is `400` and the maximum value is `5000`.
The unit of this value is `ppm`.

### Automatic self calibration (binary)
Automatic self calibration.
Value can be found in the published state on the `automatic_self_calibration` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"automatic_self_calibration": "VALUE"}`.
If value equals `ON` automatic self calibration is ON, if `OFF` OFF.

### Factory reset co2 (binary)
Factory Reset CO2 sensor.
Value can be found in the published state on the `factory_reset_co2` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"factory_reset_co2": "VALUE"}`.
If value equals `ON` factory reset co2 is ON, if `OFF` OFF.

### Pm sensor on (binary)
Enable pm sensor.
Value can be found in the published state on the `pm_sensor_on` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"pm_sensor_on": "VALUE"}`.
If value equals `ON` pm sensor on is ON, if `OFF` OFF.

### Invert gas (binary)
Enable invert logic on gasostat.
Value can be found in the published state on the `invert_gas` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"invert_gas": "VALUE"}`.
If value equals `ON` invert gas is ON, if `OFF` OFF.

### Enable co2 gas (binary)
Enable CO2 Gas Control.
Value can be found in the published state on the `enable_co2_gas` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"enable_co2_gas": "VALUE"}`.
If value equals `ON` enable co2 gas is ON, if `OFF` OFF.

### High co2 gas (numeric)
Setting High CO2 Gas Border.
Value can be found in the published state on the `high_co2_gas` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"high_co2_gas": VALUE}`.
The minimal value is `400` and the maximum value is `5000`.
The unit of this value is `ppm`.

### Low co2 gas (numeric)
Setting Low CO2 Gas Border.
Value can be found in the published state on the `low_co2_gas` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"low_co2_gas": VALUE}`.
The minimal value is `400` and the maximum value is `5000`.
The unit of this value is `ppm`.

### Enable pm25 (binary)
Enable PM2.5 Control.
Value can be found in the published state on the `enable_pm25` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"enable_pm25": "VALUE"}`.
If value equals `ON` enable pm25 is ON, if `OFF` OFF.

### High pm25 (numeric)
Setting High PM2.5 Border.
Value can be found in the published state on the `high_pm25` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"high_pm25": VALUE}`.
The minimal value is `0` and the maximum value is `1000`.
The unit of this value is `µg/m³`.

### Low pm25 (numeric)
Setting Low PM2.5 Border.
Value can be found in the published state on the `low_pm25` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"low_pm25": VALUE}`.
The minimal value is `0` and the maximum value is `1000`.
The unit of this value is `µg/m³`.

### Enable tvoc (binary)
Enable tVOC Control.
Value can be found in the published state on the `enable_tvoc` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"enable_tvoc": "VALUE"}`.
If value equals `ON` enable tvoc is ON, if `OFF` OFF.

### High tvoc (numeric)
Setting High tVOC Border.
Value can be found in the published state on the `high_tvoc` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"high_tvoc": VALUE}`.
The minimal value is `0` and the maximum value is `5000`.
The unit of this value is `ppb`.

### Low tvoc (numeric)
Setting Low tVOC Border.
Value can be found in the published state on the `low_tvoc` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"low_tvoc": VALUE}`.
The minimal value is `0` and the maximum value is `5000`.
The unit of this value is `ppb`.

### Invert illuminance control (binary)
Enable invert logic on Illuminance.
Value can be found in the published state on the `invert_illuminance_control` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"invert_illuminance_control": "VALUE"}`.
If value equals `ON` invert illuminance control is ON, if `OFF` OFF.

### Enable illuminance control (binary)
Enable Illuminance Control.
Value can be found in the published state on the `enable_illuminance_control` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"enable_illuminance_control": "VALUE"}`.
If value equals `ON` enable illuminance control is ON, if `OFF` OFF.

### High illuminance (numeric)
Setting High Illuminance Border.
Value can be found in the published state on the `high_illuminance` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"high_illuminance": VALUE}`.
The minimal value is `0` and the maximum value is `65535`.
The unit of this value is `raw`.

### Low illuminance (numeric)
Setting Low Illuminance Border.
Value can be found in the published state on the `low_illuminance` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"low_illuminance": VALUE}`.
The minimal value is `0` and the maximum value is `65535`.
The unit of this value is `raw`.

### Invert temperature control (binary)
Enable invert logic on Temperature.
Value can be found in the published state on the `invert_temperature_control` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"invert_temperature_control": "VALUE"}`.
If value equals `ON` invert temperature control is ON, if `OFF` OFF.

### Enable temperature control (binary)
Enable Temperature Control.
Value can be found in the published state on the `enable_temperature_control` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"enable_temperature_control": "VALUE"}`.
If value equals `ON` enable temperature control is ON, if `OFF` OFF.

### High temperature (numeric)
Setting High Temperature Border.
Value can be found in the published state on the `high_temperature` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"high_temperature": VALUE}`.
The minimal value is `-10` and the maximum value is `60`.
The unit of this value is `°C`.

### Low temperature (numeric)
Setting Low Temperature Border.
Value can be found in the published state on the `low_temperature` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"low_temperature": VALUE}`.
The minimal value is `-10` and the maximum value is `60`.
The unit of this value is `°C`.

### Invert humidity control (binary)
Enable invert logic on Humidity.
Value can be found in the published state on the `invert_humidity_control` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"invert_humidity_control": "VALUE"}`.
If value equals `ON` invert humidity control is ON, if `OFF` OFF.

### Enable humidity control (binary)
Enable Humidity Control.
Value can be found in the published state on the `enable_humidity_control` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"enable_humidity_control": "VALUE"}`.
If value equals `ON` enable humidity control is ON, if `OFF` OFF.

### High humidity (numeric)
Setting High Humidity Border.
Value can be found in the published state on the `high_humidity` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"high_humidity": VALUE}`.
The minimal value is `0` and the maximum value is `100`.
The unit of this value is `%`.

### Low humidity (numeric)
Setting Low Humidity Border.
Value can be found in the published state on the `low_humidity` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"low_humidity": VALUE}`.
The minimal value is `0` and the maximum value is `100`.
The unit of this value is `%`.

