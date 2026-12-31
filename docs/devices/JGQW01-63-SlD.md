---
title: "Slacky-DIY JGQW01-63-SlD control via MQTT"
description: "Integrate your Slacky-DIY JGQW01-63-SlD via Zigbee2MQTT with whatever smart home infrastructure you are using without the vendor's bridge or gateway."
addedAt: 2026-12-31T16:51:18.117Z
pageClass: device-page
---

<!-- !!!! -->
<!-- ATTENTION: This file is auto-generated through docgen! -->
<!-- You can only edit the "Notes"-Section between the two comment lines "Notes BEGIN" and "Notes END". -->
<!-- Do not use h1 or h2 heading within "## Notes"-Section. -->
<!-- !!!! -->

# Slacky-DIY JGQW01-63-SlD

|     |     |
|-----|-----|
| Model | JGQW01-63-SlD  |
| Vendor  | [Slacky-DIY](/supported-devices/#v=Slacky-DIY)  |
| Description | Tuya Zigbee circuit breaker 63A with custom firmware |
| Exposes | alarm, alarm_active, last_alarm, prepayment_switch, zeroing_energy, reset_total_energy, switch (state), power_on_behavior, power, voltage, ac_frequency, power_factor, current, energy, temperature, temperature_threshold, temperature_breaker, over_voltage_protection, under_voltage_protection, over_current_protection, over_voltage_protection_enable, under_voltage_protection_enable, over_current_protection_enable, over_current_delay, over_voltage_delay, under_voltage_delay, over_vol_recovery_time, power_on_delay, lcd_switch, balance_energy |
| Picture | ![Slacky-DIY JGQW01-63-SlD](https://www.zigbee2mqtt.io/images/devices/JGQW01-63-SlD.png) |



<!-- Notes BEGIN: You can edit here. Add "## Notes" headline if not already present. -->
[Original project description](https://github.com/slacky1965/tuya_circuit_breaker_63a_zrd)
<!-- Notes END: Do not edit below this line -->


## OTA updates
This device supports OTA updates, for more information see [OTA updates](../guide/usage/ota_updates.md).


## Options
*[How to use device type specific configuration](../guide/configuration/devices-groups.md#specific-device-options)*

* `power_calibration`: Calibrates the power value (percentual offset), takes into effect on next report of device. The value must be a number.

* `power_precision`: Number of digits after decimal point for power, takes into effect on next report of device. This option can only decrease the precision, not increase it. The value must be a number with a minimum value of `0` and with a maximum value of `3`

* `voltage_calibration`: Calibrates the voltage value (percentual offset), takes into effect on next report of device. The value must be a number.

* `voltage_precision`: Number of digits after decimal point for voltage, takes into effect on next report of device. This option can only decrease the precision, not increase it. The value must be a number with a minimum value of `0` and with a maximum value of `3`

* `ac_frequency_calibration`: Calibrates the ac_frequency value (absolute offset), takes into effect on next report of device. The value must be a number.

* `ac_frequency_precision`: Number of digits after decimal point for ac_frequency, takes into effect on next report of device. This option can only decrease the precision, not increase it. The value must be a number with a minimum value of `0` and with a maximum value of `3`

* `current_calibration`: Calibrates the current value (percentual offset), takes into effect on next report of device. The value must be a number.

* `current_precision`: Number of digits after decimal point for current, takes into effect on next report of device. This option can only decrease the precision, not increase it. The value must be a number with a minimum value of `0` and with a maximum value of `3`

* `energy_calibration`: Calibrates the energy value (percentual offset), takes into effect on next report of device. The value must be a number.

* `energy_precision`: Number of digits after decimal point for energy, takes into effect on next report of device. This option can only decrease the precision, not increase it. The value must be a number with a minimum value of `0` and with a maximum value of `3`

* `temperature_calibration`: Calibrates the temperature value (absolute offset), takes into effect on next report of device. The value must be a number.

* `temperature_precision`: Number of digits after decimal point for temperature, takes into effect on next report of device. This option can only decrease the precision, not increase it. The value must be a number with a minimum value of `0` and with a maximum value of `3`

* `state_action`: State actions will also be published as 'action' when true (default false). The value must be `true` or `false`


## Exposes

### Alarm (text)
Active protection faults (decoded from the fault bitmap).
Value can be found in the published state on the `alarm` property.
It's not possible to read (`/get`) or write (`/set`) this value.

### Alarm active (binary)
Any protection fault is currently active.
Value can be found in the published state on the `alarm_active` property.
It's not possible to read (`/get`) or write (`/set`) this value.
If value equals `ON` alarm active is ON, if `OFF` OFF.

### Last alarm (text)
Last alarm event received from the device.
Value can be found in the published state on the `last_alarm` property.
It's not possible to read (`/get`) or write (`/set`) this value.

### Prepayment switch (binary)
Trip the breaker when the prepaid balance is empty.
Value can be found in the published state on the `prepayment_switch` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"prepayment_switch": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"prepayment_switch": "VALUE"}`.
If value equals `ON` prepayment switch is ON, if `OFF` OFF.

### Zeroing energy (enum)
Zero the prepaid balance (DP12, Tuya app: Zeroing Energy).
Value will **not** be published in the state.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"zeroing_energy": "VALUE"}`.
The possible values are: `zeroing_energy`.

### Reset total energy (enum)
Reset the total energy counter (DP34).
Value will **not** be published in the state.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"reset_total_energy": "VALUE"}`.
The possible values are: `reset_total_energy`.

### Switch 
The current state of this switch is in the published state under the `state` property (value is `ON` or `OFF`).
To control this switch publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"state": "ON"}`, `{"state": "OFF"}` or `{"state": "TOGGLE"}`.
To read the current state of this switch publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"state": ""}`.

#### On with timed off
When setting the state to ON, it might be possible to specify an automatic shutoff after a certain amount of time. To do this add an additional property `on_time` to the payload which is the time in seconds the state should remain on.
Additionally an `off_wait_time` property can be added to the payload to specify the cooldown time in seconds when the switch will not answer to other on with timed off commands.
Support depends on the switch firmware. Some devices might require both `on_time` and `off_wait_time` to work
Examples : `{"state" : "ON", "on_time": 300}`, `{"state" : "ON", "on_time": 300, "off_wait_time": 120}`.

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

### AC frequency (numeric)
Measured electrical AC frequency.
Value can be found in the published state on the `ac_frequency` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"ac_frequency": ""}`.
It's not possible to write (`/set`) this value.
The unit of this value is `Hz`.

### Power factor (numeric)
Instantaneous measured power factor.
Value can be found in the published state on the `power_factor` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"power_factor": ""}`.
It's not possible to write (`/set`) this value.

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

### Temperature (numeric)
Measured device temperature.
Value can be found in the published state on the `temperature` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"temperature": ""}`.
It's not possible to write (`/set`) this value.
The unit of this value is `°C`.

### Temperature threshold (numeric)
High-temperature trip threshold.
Value can be found in the published state on the `temperature_threshold` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"temperature_threshold": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"temperature_threshold": VALUE}`.
The minimal value is `1` and the maximum value is `200`.
The unit of this value is `°C`.

### Temperature breaker (enum)
High-temperature protection mode: alarm_only, alarm_and_trip or off.
Value can be found in the published state on the `temperature_breaker` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"temperature_breaker": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"temperature_breaker": "VALUE"}`.
The possible values are: `alarm_only`, `alarm_and_trip`, `off`.

### Over voltage protection (numeric)
Overvoltage trip threshold.
Value can be found in the published state on the `over_voltage_protection` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"over_voltage_protection": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"over_voltage_protection": VALUE}`.
The minimal value is `0` and the maximum value is `655`.
The unit of this value is `V`.

### Under voltage protection (numeric)
Undervoltage trip threshold.
Value can be found in the published state on the `under_voltage_protection` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"under_voltage_protection": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"under_voltage_protection": VALUE}`.
The minimal value is `0` and the maximum value is `655`.
The unit of this value is `V`.

### Over current protection (numeric)
Overcurrent trip threshold.
Value can be found in the published state on the `over_current_protection` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"over_current_protection": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"over_current_protection": VALUE}`.
The minimal value is `1` and the maximum value is `63`.
The unit of this value is `A`.

### Over voltage protection enable (enum)
Overvoltage protection mode: alarm_only, alarm_and_trip or off.
Value can be found in the published state on the `over_voltage_protection_enable` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"over_voltage_protection_enable": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"over_voltage_protection_enable": "VALUE"}`.
The possible values are: `alarm_only`, `alarm_and_trip`, `off`.

### Under voltage protection enable (enum)
Undervoltage protection mode: alarm_only, alarm_and_trip or off.
Value can be found in the published state on the `under_voltage_protection_enable` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"under_voltage_protection_enable": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"under_voltage_protection_enable": "VALUE"}`.
The possible values are: `alarm_only`, `alarm_and_trip`, `off`.

### Over current protection enable (enum)
Overcurrent protection mode: alarm_only, alarm_and_trip or off.
Value can be found in the published state on the `over_current_protection_enable` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"over_current_protection_enable": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"over_current_protection_enable": "VALUE"}`.
The possible values are: `alarm_only`, `alarm_and_trip`, `off`.

### Over current delay (numeric)
Overcurrent trip delay.
Value can be found in the published state on the `over_current_delay` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"over_current_delay": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"over_current_delay": VALUE}`.
The minimal value is `0` and the maximum value is `6553`.
The unit of this value is `s`.

### Over voltage delay (numeric)
Overvoltage trip delay.
Value can be found in the published state on the `over_voltage_delay` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"over_voltage_delay": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"over_voltage_delay": VALUE}`.
The minimal value is `0` and the maximum value is `6553`.
The unit of this value is `s`.

### Under voltage delay (numeric)
Undervoltage trip delay.
Value can be found in the published state on the `under_voltage_delay` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"under_voltage_delay": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"under_voltage_delay": VALUE}`.
The minimal value is `0` and the maximum value is `6553`.
The unit of this value is `s`.

### Over vol recovery time (numeric)
Delay before closing the breaker after a voltage fault.
Value can be found in the published state on the `over_vol_recovery_time` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"over_vol_recovery_time": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"over_vol_recovery_time": VALUE}`.
The minimal value is `0` and the maximum value is `65535`.
The unit of this value is `s`.

### Power on delay (numeric)
Delay before closing the breaker after power-up.
Value can be found in the published state on the `power_on_delay` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"power_on_delay": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"power_on_delay": VALUE}`.
The minimal value is `0` and the maximum value is `86400`.
The unit of this value is `s`.

### Lcd switch (binary)
LCD display.
Value can be found in the published state on the `lcd_switch` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"lcd_switch": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"lcd_switch": "VALUE"}`.
If value equals `ON` lcd switch is ON, if `OFF` OFF.

### Balance energy (numeric)
Remaining prepaid energy.
Value can be found in the published state on the `balance_energy` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"balance_energy": ""}`.
It's not possible to write (`/set`) this value.
The unit of this value is `kWh`.

