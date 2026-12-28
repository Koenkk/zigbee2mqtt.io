---
title: "Repenic Ltd. RD-250ZG control via MQTT"
description: "Integrate your Repenic Ltd. RD-250ZG via Zigbee2MQTT with whatever smart home infrastructure you are using without the vendor's bridge or gateway."
addedAt: 2026-03-31T19:04:39
pageClass: device-page
---

<!-- !!!! -->
<!-- ATTENTION: This file is auto-generated through docgen! -->
<!-- You can only edit the "Notes"-Section between the two comment lines "Notes BEGIN" and "Notes END". -->
<!-- Do not use h1 or h2 heading within "## Notes"-Section. -->
<!-- !!!! -->

# Repenic Ltd. RD-250ZG

|     |     |
|-----|-----|
| Model | RD-250ZG  |
| Vendor  | [Repenic Ltd.](/supported-devices/#v=Repenic%20Ltd.)  |
| Description | Dimmer |
| Exposes | light (state, brightness), power_on_behavior, power, voltage, current, energy, min_brightness, max_brightness, start_brightness, boost, dimming_mode, default_move_rate, sleep_pattern, wakeup_pattern, night_pattern, scene_mode, action |
| Picture | ![Repenic Ltd. RD-250ZG](https://www.zigbee2mqtt.io/images/devices/RD-250ZG.png) |



<!-- Notes BEGIN: You can edit here. Add "## Notes" headline if not already present. -->


<!-- Notes END: Do not edit below this line -->



## Options
*[How to use device type specific configuration](../guide/configuration/devices-groups.md#specific-device-options)*

* `power_calibration`: Calibrates the power value (percentual offset), takes into effect on next report of device. The value must be a number.

* `power_precision`: Number of digits after decimal point for power, takes into effect on next report of device. This option can only decrease the precision, not increase it. The value must be a number with a minimum value of `0` and with a maximum value of `3`

* `voltage_calibration`: Calibrates the voltage value (percentual offset), takes into effect on next report of device. The value must be a number.

* `voltage_precision`: Number of digits after decimal point for voltage, takes into effect on next report of device. This option can only decrease the precision, not increase it. The value must be a number with a minimum value of `0` and with a maximum value of `3`

* `current_calibration`: Calibrates the current value (percentual offset), takes into effect on next report of device. The value must be a number.

* `current_precision`: Number of digits after decimal point for current, takes into effect on next report of device. This option can only decrease the precision, not increase it. The value must be a number with a minimum value of `0` and with a maximum value of `3`

* `energy_calibration`: Calibrates the energy value (percentual offset), takes into effect on next report of device. The value must be a number.

* `energy_precision`: Number of digits after decimal point for energy, takes into effect on next report of device. This option can only decrease the precision, not increase it. The value must be a number with a minimum value of `0` and with a maximum value of `3`

* `transition`: Controls the transition time (in seconds) of on/off, brightness, color temperature (if applicable) and color (if applicable) changes. Defaults to `0` (no transition). The value must be a number with a minimum value of `0`

* `state_action`: State actions will also be published as 'action' when true (default false). The value must be `true` or `false`


## Exposes

### Light 
This light supports the following features: `state`, `brightness`.
- `state`: To control the state publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"state": "ON"}`, `{"state": "OFF"}` or `{"state": "TOGGLE"}`. To read the state send a message to `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"state": ""}`.
                
- `brightness`: To control the brightness publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"brightness": VALUE}` where `VALUE` is a number between `0` and `254`. To read the brightness send a message to `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"brightness": ""}`.
                

#### On with timed off
When setting the state to ON, it might be possible to specify an automatic shutoff after a certain amount of time. To do this add an additional property `on_time` to the payload which is the time in seconds the state should remain on.
Additionally an `off_wait_time` property can be added to the payload to specify the cooldown time in seconds when the light will not answer to other on with timed off commands.
Support depends on the light firmware. Some devices might require both `on_time` and `off_wait_time` to work
Examples : `{"state" : "ON", "on_time": 300}`, `{"state" : "ON", "on_time": 300, "off_wait_time": 120}`.

#### Transition
For all of the above mentioned features it is possible to do a transition of the value over time. To do this add an additional property `transition` to the payload which is the transition time in seconds.
Examples: `{"brightness":156,"transition":3}`, `{"color_temp":241,"transition":1}`.

#### Moving/stepping
Instead of setting a value (e.g. brightness) directly it is also possible to:
- move: this will automatically move the value over time, to stop send value `stop` or `0`.
- step: this will increment/decrement the current value by the given one.

The direction of move and step can be either up or down, provide a negative value to move/step down, a positive value to move/step up.
To do this send a payload like below to `zigbee2mqtt/FRIENDLY_NAME/set`

**NOTE**: brightness move/step will stop at the minimum brightness and won't turn on the light when it's off. In this case use `brightness_move_onoff`/`brightness_step_onoff`
```js
{
  "brightness_move": -40, // Starts moving brightness down at 40 units per second
  "brightness_move": 0, // Stop moving brightness
  "brightness_step": 40 // Increases brightness by 40
}
````

### Power-on behavior (enum)
Controls the behavior when the device is powered on after power loss.
Value can be found in the published state on the `power_on_behavior` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"power_on_behavior": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"power_on_behavior": "VALUE"}`.
The possible values are: `off`, `on`, `toggle`, `previous`.

### Power (numeric)
Instantaneous measured power.
Value can be found in the published state on the `power` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"power": ""}`.
It's not possible to write (`/set`) this value.
The unit of this value is `W`.

### Voltage (numeric)
Measured electrical potential value.
Value can be found in the published state on the `voltage` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"voltage": ""}`.
It's not possible to write (`/set`) this value.
The unit of this value is `V`.

### Current (numeric)
Instantaneous measured electrical current.
Value can be found in the published state on the `current` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"current": ""}`.
It's not possible to write (`/set`) this value.
The unit of this value is `A`.

### Energy (numeric)
Sum of consumed energy.
Value can be found in the published state on the `energy` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"energy": ""}`.
It's not possible to write (`/set`) this value.
The unit of this value is `kWh`.

### Min brightness (numeric)
Minimum brightness (≈1–99%).
Value can be found in the published state on the `min_brightness` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"min_brightness": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"min_brightness": VALUE}`.
The minimal value is `1` and the maximum value is `99`.

### Max brightness (numeric)
Maximum brightness (≈1–100%).
Value can be found in the published state on the `max_brightness` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"max_brightness": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"max_brightness": VALUE}`.
The minimal value is `1` and the maximum value is `100`.

### Start brightness (numeric)
Default brightness at power-on/startup (0-254).
Value can be found in the published state on the `start_brightness` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"start_brightness": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"start_brightness": VALUE}`.
The minimal value is `0` and the maximum value is `254`.

### Boost (binary)
Boost function.
Value can be found in the published state on the `boost` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"boost": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"boost": "VALUE"}`.
If value equals `ON` boost is ON, if `OFF` OFF.

### Dimming mode (enum)
Dimming mode.
Value can be found in the published state on the `dimming_mode` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"dimming_mode": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"dimming_mode": "VALUE"}`.
The possible values are: `Leading edge`, `Trailing edge`.

### Default move rate (numeric)
Default Move Rate.
Value can be found in the published state on the `default_move_rate` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"default_move_rate": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"default_move_rate": VALUE}`.
The minimal value is `1` and the maximum value is `10`.

### Sleep pattern (composite)
Co-sleeping mode.
Can be set by publishing to `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"sleep_pattern": {"state": "VALUE", "hour": VALUE, "minute": VALUE, "duration": "VALUE"}}`
- `state` (binary) allowed values: `ON` or `OFF`
- `hour` (numeric) max value is 23
- `minute` (numeric) max value is 59
- `duration` (enum): Duration in minutes allowed values: `10`, `20`, `30`

### Wakeup pattern (composite)
Sunrise mode.
Can be set by publishing to `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"wakeup_pattern": {"state": "VALUE", "hour": VALUE, "minute": VALUE, "brightness": VALUE, "duration": "VALUE"}}`
- `state` (binary) allowed values: `ON` or `OFF`
- `hour` (numeric) max value is 23
- `minute` (numeric) max value is 59
- `brightness` (numeric) min value is 1, max value is 100, unit is %
- `duration` (enum): Duration in minutes allowed values: `10`, `20`, `30`

### Night pattern (composite)
Moonlight mode, ends the next day.
Can be set by publishing to `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"night_pattern": {"state": "VALUE", "hour": VALUE, "minute": VALUE, "brightness": VALUE, "end_hour": VALUE, "end_minute": VALUE}}`
- `state` (binary) allowed values: `ON` or `OFF`
- `hour` (numeric) max value is 23
- `minute` (numeric) max value is 59
- `brightness` (numeric) min value is 1, max value is 100, unit is %
- `end_hour` (numeric) max value is 23
- `end_minute` (numeric) max value is 59

### Scene mode (binary)
Scene mode.
Value can be found in the published state on the `scene_mode` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"scene_mode": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"scene_mode": "VALUE"}`.
If value equals `ON` scene mode is ON, if `OFF` OFF.

### Action (enum)
Triggered action (e.g. a button click).
Value can be found in the published state on the `action` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The possible values are: `hold`, `release`, `double`, `triple`.

