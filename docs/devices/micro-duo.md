---
title: "Heatzy micro-duo control via MQTT"
description: "Integrate your Heatzy micro-duo via Zigbee2MQTT with whatever smart home infrastructure you are using without the vendor's bridge or gateway."
addedAt: 2026-12-01T14:10:59.674Z
pageClass: device-page
---

<!-- !!!! -->
<!-- ATTENTION: This file is auto-generated through docgen! -->
<!-- You can only edit the "Notes"-Section between the two comment lines "Notes BEGIN" and "Notes END". -->
<!-- Do not use h1 or h2 heading within "## Notes"-Section. -->
<!-- !!!! -->

# Heatzy micro-duo

|     |     |
|-----|-----|
| Model | micro-duo  |
| Vendor  | [Heatzy](/supported-devices/#v=Heatzy)  |
| Description | Pilot wire controller with relay, energy metering and Bluetooth OTA |
| Exposes | switch (state), power, energy, device_temperature, overheat_threshold, power_overload_threshold, last_alarm, pilot_wire_mode, ble_ota_status, ble_ota |
| Picture | ![Heatzy micro-duo](https://www.zigbee2mqtt.io/images/devices/micro-duo.png) |



<!-- Notes BEGIN: You can edit here. Add "## Notes" headline if not already present. -->


<!-- Notes END: Do not edit below this line -->


## OTA updates
This device supports OTA updates, for more information see [OTA updates](../guide/usage/ota_updates.md).


## Options
*[How to use device type specific configuration](../guide/configuration/devices-groups.md#specific-device-options)*

* `power_calibration`: Calibrates the power value (percentual offset), takes into effect on next report of device. The value must be a number.

* `power_precision`: Number of digits after decimal point for power, takes into effect on next report of device. This option can only decrease the precision, not increase it. The value must be a number with a minimum value of `0` and with a maximum value of `3`

* `energy_calibration`: Calibrates the energy value (percentual offset), takes into effect on next report of device. The value must be a number.

* `energy_precision`: Number of digits after decimal point for energy, takes into effect on next report of device. This option can only decrease the precision, not increase it. The value must be a number with a minimum value of `0` and with a maximum value of `3`

* `device_temperature_calibration`: Calibrates the device_temperature value (absolute offset), takes into effect on next report of device. The value must be a number.

* `state_action`: State actions will also be published as 'action' when true (default false). The value must be `true` or `false`


## Exposes

### Switch (relay endpoint)
The current state of this switch is in the published state under the `state_relay` property (value is `ON` or `OFF`).
To control this switch publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"state_relay": "ON"}`, `{"state_relay": "OFF"}` or `{"state_relay": "TOGGLE"}`.
To read the current state of this switch publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"state_relay": ""}`.

#### On with timed off
When setting the state to ON, it might be possible to specify an automatic shutoff after a certain amount of time. To do this add an additional property `on_time` to the payload which is the time in seconds the state should remain on.
Additionally an `off_wait_time` property can be added to the payload to specify the cooldown time in seconds when the switch will not answer to other on with timed off commands.
Support depends on the switch firmware. Some devices might require both `on_time` and `off_wait_time` to work
Examples : `{"state" : "ON", "on_time": 300}`, `{"state" : "ON", "on_time": 300, "off_wait_time": 120}`.

### Power (numeric, relay endpoint)
Instantaneous measured power.
Value can be found in the published state on the `power_relay` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"power_relay": ""}`.
It's not possible to write (`/set`) this value.
The unit of this value is `W`.

### Energy (numeric, relay endpoint)
Sum of consumed energy.
Value can be found in the published state on the `energy_relay` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"energy_relay": ""}`.
It's not possible to write (`/set`) this value.
The unit of this value is `kWh`.

### Device temperature (numeric, relay endpoint)
Temperature of the device.
Value can be found in the published state on the `device_temperature_relay` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"device_temperature_relay": ""}`.
It's not possible to write (`/set`) this value.
The unit of this value is `°C`.

### Overheat threshold (numeric)
Overheat threshold.
Value can be found in the published state on the `overheat_threshold` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"overheat_threshold": ""}`.
It's not possible to write (`/set`) this value.
The unit of this value is `°C`.

### Power overload threshold (numeric)
Power overload threshold.
Value can be found in the published state on the `power_overload_threshold` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"power_overload_threshold": ""}`.
It's not possible to write (`/set`) this value.
The unit of this value is `W`.

### Last alarm (enum)
Last alarm reported by the device.
Value can be found in the published state on the `last_alarm` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The possible values are: `power_overload`, `overheat`.

### Pilot wire mode (enum, pilot_wire endpoint)
Pilot wire mode.
Value can be found in the published state on the `pilot_wire_mode_pilot_wire` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"pilot_wire_mode_pilot_wire": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"pilot_wire_mode_pilot_wire": "VALUE"}`.
The possible values are: `off`, `comfort`, `eco`, `frost_protection`, `comfort_-1`, `comfort_-2`.

### Ble ota status (enum, ble_ota endpoint)
Current Bluetooth OTA state.
Value can be found in the published state on the `ble_ota_status_ble_ota` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"ble_ota_status_ble_ota": ""}`.
It's not possible to write (`/set`) this value.
The possible values are: `disabled`, `advertising`, `connected`, `receiving`, `verifying`.

### Ble ota (binary)
Open or close the Bluetooth OTA window.
Value can be found in the published state on the `ble_ota` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"ble_ota": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"ble_ota": "VALUE"}`.
If value equals `ON` ble ota is ON, if `OFF` OFF.

