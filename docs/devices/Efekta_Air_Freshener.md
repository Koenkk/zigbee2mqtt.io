---
title: "EFEKTA Efekta_Air_Freshener control via MQTT"
description: "Integrate your EFEKTA Efekta_Air_Freshener via Zigbee2MQTT with whatever smart home infrastructure you are using without the vendor's bridge or gateway."
addedAt: 2026-12-31T16:51:17.961Z
pageClass: device-page
---

<!-- !!!! -->
<!-- ATTENTION: This file is auto-generated through docgen! -->
<!-- You can only edit the "Notes"-Section between the two comment lines "Notes BEGIN" and "Notes END". -->
<!-- Do not use h1 or h2 heading within "## Notes"-Section. -->
<!-- !!!! -->

# EFEKTA Efekta_Air_Freshener

|     |     |
|-----|-----|
| Model | Efekta_Air_Freshener  |
| Vendor  | [EFEKTA](/supported-devices/#v=EFEKTA)  |
| Description | Automatic smart air freshener. |
| Exposes | switch (state), illuminance, battery, voltage, battery_low, freshener_interval, double_spray, automatic_mode_by_time, automatic_mode_by_light, illuminance_report, illuminance_border, aerosol_can_replacing, aerosol_can_trigger_counter, aerosol_can_capasity, night_mode_onoff, night_mode_on, night_mode_off |
| Picture | ![EFEKTA Efekta_Air_Freshener](https://www.zigbee2mqtt.io/images/devices/Efekta_Air_Freshener.png) |



<!-- Notes BEGIN: You can edit here. Add "## Notes" headline if not already present. -->


<!-- Notes END: Do not edit below this line -->



## Options
*[How to use device type specific configuration](../guide/configuration/devices-groups.md#specific-device-options)*

* `illuminance_calibration`: Calibrates the illuminance value (percentual offset), takes into effect on next report of device. The value must be a number.

* `state_action`: State actions will also be published as 'action' when true (default false). The value must be `true` or `false`

* `illuminance_raw`: Expose the raw illuminance value. The value must be `true` or `false`


## Exposes

### Switch 
The current state of this switch is in the published state under the `state` property (value is `ON` or `OFF`).
To control this switch publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"state": "ON"}`, `{"state": "OFF"}` or `{"state": "TOGGLE"}`.
To read the current state of this switch publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"state": ""}`.

#### On with timed off
When setting the state to ON, it might be possible to specify an automatic shutoff after a certain amount of time. To do this add an additional property `on_time` to the payload which is the time in seconds the state should remain on.
Additionally an `off_wait_time` property can be added to the payload to specify the cooldown time in seconds when the switch will not answer to other on with timed off commands.
Support depends on the switch firmware. Some devices might require both `on_time` and `off_wait_time` to work
Examples : `{"state" : "ON", "on_time": 300}`, `{"state" : "ON", "on_time": 300, "off_wait_time": 120}`.

### Illuminance (numeric)
Measured illuminance. 0 = too low to be measured.
Value can be found in the published state on the `illuminance` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The unit of this value is `lx`.

### Battery (numeric)
Remaining battery in %.
Value can be found in the published state on the `battery` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"battery": ""}`.
It's not possible to write (`/set`) this value.
The minimal value is `0` and the maximum value is `100`.
The unit of this value is `%`.

### Voltage (numeric)
Reported battery voltage in millivolts.
Value can be found in the published state on the `voltage` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"voltage": ""}`.
It's not possible to write (`/set`) this value.
The unit of this value is `mV`.

### Battery low (binary)
Empty battery indicator.
Value can be found in the published state on the `battery_low` property.
It's not possible to read (`/get`) or write (`/set`) this value.
If value equals `true` battery low is ON, if `false` OFF.

### Freshener interval (numeric)
Setting the sensor freshener_interval in minutes, by default 30 minutes.
Value can be found in the published state on the `freshener_interval` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"freshener_interval": VALUE}`.
The minimal value is `5` and the maximum value is `120`.
The unit of this value is `min`.

### Double spray (binary)
Double spray mode.
Value can be found in the published state on the `double_spray` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"double_spray": "VALUE"}`.
If value equals `ON` double spray is ON, if `OFF` OFF.

### Automatic mode by time (binary)
Enabling automatic mode by time.
Value can be found in the published state on the `automatic_mode_by_time` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"automatic_mode_by_time": "VALUE"}`.
If value equals `ON` automatic mode by time is ON, if `OFF` OFF.

### Automatic mode by light (binary)
Enabling automatic mode by light.
Value can be found in the published state on the `automatic_mode_by_light` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"automatic_mode_by_light": "VALUE"}`.
If value equals `ON` automatic mode by light is ON, if `OFF` OFF.

### Illuminance report (binary)
Enabling light reporting.
Value can be found in the published state on the `illuminance_report` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"illuminance_report": "VALUE"}`.
If value equals `ON` illuminance report is ON, if `OFF` OFF.

### Illuminance border (numeric)
Light level border.
Value can be found in the published state on the `illuminance_border` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"illuminance_border": VALUE}`.
The minimal value is `1` and the maximum value is `1000`.

### Aerosol can replacing (binary)
Replacing the air freshener can.
Value can be found in the published state on the `aerosol_can_replacing` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"aerosol_can_replacing": "VALUE"}`.
If value equals `ON` aerosol can replacing is ON, if `OFF` OFF.

### Aerosol can trigger counter (numeric)
How many times did the air freshener work.
Value can be found in the published state on the `aerosol_can_trigger_counter` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"aerosol_can_trigger_counter": ""}`.
It's not possible to write (`/set`) this value.

### Aerosol can capasity (numeric)
Air freshener can capacity.
Value can be found in the published state on the `aerosol_can_capasity` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"aerosol_can_capasity": ""}`.
It's not possible to write (`/set`) this value.

### Night mode onoff (binary)
Night mode.
Value can be found in the published state on the `night_mode_onoff` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"night_mode_onoff": "VALUE"}`.
If value equals `ON` night mode onoff is ON, if `OFF` OFF.

### Night mode on (numeric)
Night mode activation time.
Value can be found in the published state on the `night_mode_on` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"night_mode_on": VALUE}`.
The minimal value is `0` and the maximum value is `23`.
The unit of this value is `Hr`.

### Night mode off (numeric)
Night mode deactivation time.
Value can be found in the published state on the `night_mode_off` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"night_mode_off": VALUE}`.
The minimal value is `0` and the maximum value is `23`.
The unit of this value is `Hr`.

