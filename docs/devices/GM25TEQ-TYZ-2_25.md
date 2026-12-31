---
title: "Moes GM25TEQ-TYZ-2/25 control via MQTT"
description: "Integrate your Moes GM25TEQ-TYZ-2/25 via Zigbee2MQTT with whatever smart home infrastructure you are using without the vendor's bridge or gateway."
addedAt: 2025-08-01T15:19:08
pageClass: device-page
---

<!-- !!!! -->
<!-- ATTENTION: This file is auto-generated through docgen! -->
<!-- You can only edit the "Notes"-Section between the two comment lines "Notes BEGIN" and "Notes END". -->
<!-- Do not use h1 or h2 heading within "## Notes"-Section. -->
<!-- !!!! -->

# Moes GM25TEQ-TYZ-2/25

|     |     |
|-----|-----|
| Model | GM25TEQ-TYZ-2/25  |
| Vendor  | [Moes](/supported-devices/#v=Moes)  |
| Description | Roller Shade Blinds Motor for 38mm Tube |
| Exposes | cover (state, position), motor_direction, calibration, fault |
| Picture | ![Moes GM25TEQ-TYZ-2/25](https://www.zigbee2mqtt.io/images/devices/GM25TEQ-TYZ-2-25.png) |



<!-- Notes BEGIN: You can edit here. Add "## Notes" headline if not already present. -->
## Notes

### Setting upper and lower limits via Zigbee (`calibration`) - No 433 MHz remote control needed
Limit learning via `calibration` only works when **no limits are currently saved** on the motor, and **both limits (upper and lower) must always be taught together in one pass** (individual limits cannot be adjusted separately). If limits are already saved, turning `calibration` `ON` will still beep once, but `STOP` will not store new limits and `calibration` will stay `ON` until switched back to `OFF`.

1. **Make sure the limits are cleared first:**
   - First enable **`Permit join`** in Zigbee2MQTT (holding the motor button in the next step clears the saved limits **and** resets the Zigbee connection, so `Permit join` must be active for the motor to rejoin automatically).
   - Then press and hold the motor programming button continuously (~11 s) until the motor **jogs up/down 4 times AND then beeps 3 times** before releasing. *Do not release early after the first jog (it may already beep 1–2 times there, which does not clear limits).*
   - Once the motor has rejoined, disable **`Permit join`** in Zigbee2MQTT.
2. **Set `motor_direction` before starting `calibration`:** Clearing the limits via the motor button also resets `motor_direction` back to `normal`. While `calibration` is still `OFF`, briefly test `OPEN`/`CLOSE` + `STOP` and adjust `motor_direction` (`normal` / `reversed`) so that `OPEN` moves **up** and `CLOSE` moves **down**.
3. Turn **`calibration` `ON`** → motor emits **1 beep** (learning mode active).
4. Send **`OPEN`**, then press **`STOP`** at the desired upper limit → **this first `STOP` immediately saves the upper limit** (**2 beeps**; no jogging or fine-tuning is possible while `calibration` is `ON`).
5. Send **`CLOSE`**, then press **`STOP`** at the desired lower limit → **this `STOP` immediately saves the lower limit** (**2 beeps**, and `calibration` switches back to `OFF` automatically).

If you are not satisfied with either limit, fine-tuning afterwards is not possible — restart from **step 1** to clear and re-learn both limits.
<!-- Notes END: Do not edit below this line -->



## Options
*[How to use device type specific configuration](../guide/configuration/devices-groups.md#specific-device-options)*

* `time_start`: Reply to Tuya-specific time synchronization requests: "1970" - Reply with seconds since 1970/01/01 (recommended, should stop the device from asking), "2000" - Reply with seconds since 2000/01/01 (use if the weekday is wrong with 1970), "off" - Don't reply (use if replying causes too much traffic). Default for this device: "off". The value must be one of `1970`, `2000`, `off`


## Exposes

### Cover 
The current state of this cover is in the published state under the `state` property (value is `OPEN` or `CLOSE`).
To control this cover publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"state": "OPEN"}`, `{"state": "CLOSE"}`, `{"state": "STOP"}`.
It's not possible to read (`/get`) this value.
To change the position publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"position": VALUE}` where `VALUE` is a number between `0` and `100`.

### Motor direction (enum)
Motor rotation direction.
Value can be found in the published state on the `motor_direction` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"motor_direction": "VALUE"}`.
The possible values are: `normal`, `reversed`.

### Calibration (binary)
Limit setting mode (requires cleared limits and correct motor_direction; see device docs).
Value can be found in the published state on the `calibration` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"calibration": "VALUE"}`.
If value equals `ON` calibration is ON, if `OFF` OFF.

### Fault (binary)
Indicates whether a fault was detected.
Value can be found in the published state on the `fault` property.
It's not possible to read (`/get`) or write (`/set`) this value.
If value equals `true` fault is ON, if `false` OFF.

