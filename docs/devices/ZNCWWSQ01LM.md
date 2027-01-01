---
title: "Aqara ZNCWWSQ01LM control via MQTT"
description: "Integrate your Aqara ZNCWWSQ01LM via Zigbee2MQTT with whatever smart home infrastructure you are using without the vendor's bridge or gateway."
addedAt: 2022-12-01T15:07:19
pageClass: device-page
---

<!-- !!!! -->
<!-- ATTENTION: This file is auto-generated through docgen! -->
<!-- You can only edit the "Notes"-Section between the two comment lines "Notes BEGIN" and "Notes END". -->
<!-- Do not use h1 or h2 heading within "## Notes"-Section. -->
<!-- !!!! -->

# Aqara ZNCWWSQ01LM

|     |     |
|-----|-----|
| Model | ZNCWWSQ01LM  |
| Vendor  | [Aqara](/supported-devices/#v=Aqara)  |
| Description | Smart pet feeder C1 |
| Exposes | feed, feeding_source, feeding_size, portions_per_day, weight_per_day, error, schedule, led_indicator, child_lock, mode, serving_size, portion_weight |
| Picture | ![Aqara ZNCWWSQ01LM](https://www.zigbee2mqtt.io/images/devices/ZNCWWSQ01LM.png) |
| White-label | Aqara PETC1-M01 |



<!-- Notes BEGIN: You can edit here. Add "## Notes" headline if not already present. -->
## Notes
### Pairing

To put the device in pairing mode, hold the reset button for 5 seconds. The LED light should blink quickly and it makes a beep sound once paired.

Some users required waiting until the pet feeder performs two audible beeps before turning pairing on in z2m for the device to join the mesh.

If the feeder fails to join after migration to a different Zigbee network, and its LED flashes briefly before returning to solid blue or turning off, try the following power-on reset procedure:

1. Disconnect USB power and remove any backup batteries.
2. Hold the reset button for about 10 seconds, then release it.
3. Enable joining in Zigbee2MQTT.
4. Hold the reset button while reconnecting USB power.
5. Continue holding the button through startup until the LED flashes and the feeder beeps.

Verify that the device is successfully interviewed in Zigbee2MQTT. Check and restore the feeding schedule and other settings before relying on scheduled feeding.
<!-- Notes END: Do not edit below this line -->


## OTA updates
This device supports OTA updates, for more information see [OTA updates](../guide/usage/ota_updates.md).



## Exposes

### Feed (enum)
Start feeding.
Value can be found in the published state on the `feed` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"feed": "VALUE"}`.
The possible values are: ``, `START`.

### Feeding source (enum)
Feeding source.
Value can be found in the published state on the `feeding_source` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The possible values are: `schedule`, `manual`, `remote`.

### Feeding size (numeric)
Feeding size.
Value can be found in the published state on the `feeding_size` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The unit of this value is `portion`.

### Portions per day (numeric)
Portions per day.
Value can be found in the published state on the `portions_per_day` property.
It's not possible to read (`/get`) or write (`/set`) this value.

### Weight per day (numeric)
Weight per day.
Value can be found in the published state on the `weight_per_day` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The unit of this value is `g`.

### Error (binary)
Indicates whether there is an error with the feeder.
Value can be found in the published state on the `error` property.
It's not possible to read (`/get`) or write (`/set`) this value.
If value equals `true` error is ON, if `false` OFF.

### Schedule (list)
Feeding schedule.
Can be set by publishing to `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"schedule": [{"days": "VALUE", "hour": VALUE, "minute": VALUE, "size": VALUE}]}`
- `days` (enum) allowed values: `everyday`, `workdays`, `weekend`, `mon`, `tue`, `wed`, `thu`, `fri`, `sat`, `sun`, `mon-wed-fri-sun`, `tue-thu-sat`
- `hour` (numeric) 
- `minute` (numeric) 
- `size` (numeric) 

### Disable LED at night (binary)
LED indicator will be disabled every day from 21:00 to 09:00.
Value can be found in the published state on the `led_indicator` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"led_indicator": "VALUE"}`.
If value equals `ON` disable LED at night is ON, if `OFF` OFF.

### Child lock (binary)
Enables/disables physical input on the device.
Value can be found in the published state on the `child_lock` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"child_lock": "VALUE"}`.
If value equals `LOCK` child lock is ON, if `UNLOCK` OFF.

### Mode (enum)
Feeding mode.
Value can be found in the published state on the `mode` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"mode": "VALUE"}`.
The possible values are: `schedule`, `manual`.

### Serving size (numeric)
One serving size.
Value can be found in the published state on the `serving_size` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"serving_size": VALUE}`.
The minimal value is `1` and the maximum value is `10`.
The unit of this value is `portion`.

### Portion weight (numeric)
Portion weight.
Value can be found in the published state on the `portion_weight` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"portion_weight": VALUE}`.
The minimal value is `1` and the maximum value is `20`.
The unit of this value is `g`.

