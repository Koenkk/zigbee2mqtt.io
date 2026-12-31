---
title: "Technicolor XHK1-TC control via MQTT"
description: "Integrate your Technicolor XHK1-TC via Zigbee2MQTT with whatever smart home infrastructure you are using without the vendor's bridge or gateway."
addedAt: 2021-08-01T20:41:55Z
pageClass: device-page
---

<!-- !!!! -->
<!-- ATTENTION: This file is auto-generated through docgen! -->
<!-- You can only edit the "Notes"-Section between the two comment lines "Notes BEGIN" and "Notes END". -->
<!-- Do not use h1 or h2 heading within "## Notes"-Section. -->
<!-- !!!! -->

# Technicolor XHK1-TC

|     |     |
|-----|-----|
| Model | XHK1-TC  |
| Vendor  | [Technicolor](/supported-devices/#v=Technicolor)  |
| Description | Xfinity security keypad |
| Exposes | battery, voltage, occupancy, battery_low, tamper, presence, contact, temperature, action_code, action_transaction, action_zone, arm_mode, action |
| Picture | ![Technicolor XHK1-TC](https://www.zigbee2mqtt.io/images/devices/XHK1-TC.png) |



<!-- Notes BEGIN: You can edit here. Add "## Notes" headline if not already present. -->
## Notes

### Firmware differences (`TKA105` / `XHK1-TC` vs. `XHK1-UE`)
Unlike the Universal Electronics `XHK1-UE` (which starts an internal beep timer on `exit_delay` / `entry_delay` even when `secondsremain: 0` and `audiblenotif: 0`), the Technicolor `XHK1-TC` (raw Zigbee model `TKA105`) strictly requires non-zero values for both delay seconds and audible notifications to beep:

* **`entry_delay` (`0x05`) & `arming_away` (`0x0a`):** Require `seconds` (e.g. `30`) and `audible_notif: 1` to start beeping (slow → fast countdown pattern).
* **`exit_delay` (`0x04`):** Ignored by the `TKA105` firmware for audible countdown beeps; use `arming_away` (`0x0a`) instead (or map `exit_delay` to `0x0a` via a custom converter).
* **`not_ready` (`0x06`) & `in_alarm` (`0x07`):** Visual indication only on the `TKA105` (orange LED for `not_ready`, red LED for `in_alarm`). The internal buzzer does **not** sound for these modes, even with `seconds` and `audible_notif: 1`.
* **Sleeping device:** Because this keypad is battery-powered and sleeps when idle, it may only pick up a newly published `arm_mode` when woken up (e.g. motion detected or key press).

### Arming/Disarming from the server
To set arming mode publish the following payload to `zigbee2mqtt/FRIENDLY_NAME/set` topic:

```json
{
    "arm_mode": {
        "mode": "arm_all_zones"
    }
}
```
Valid `mode` values as per ZCL specifications are `disarm`, `arm_day_zones`, `arm_night_zones`, `arm_all_zones`, `exit_delay`, `entry_delay`, `not_ready`, `in_alarm`, `arming_stay`, `arming_night`, `arming_away`.

#### Payloads with `seconds` and `audible_notif` (required for `TKA105` beeps)
To trigger the countdown beep on the `TKA105` (with a custom converter or Z2M support exposing these fields), include `seconds` and `audible_notif`:

* **Entry delay (e.g. 30 seconds with beep):**
```json
{
    "arm_mode": {
        "mode": "entry_delay",
        "seconds": 30,
        "audible_notif": 1
    }
}
```

* **Exit delay (e.g. 60 seconds with slow → fast beep):** Use `arming_away` directly on stock `TKA105`, or `exit_delay` if your custom converter remaps `0x04` → `0x0a`:
```json
{
    "arm_mode": {
        "mode": "arming_away",
        "seconds": 60,
        "audible_notif": 1
    }
}
```

* **Stop beeping / Disarm:**
```json
{
    "arm_mode": {
        "mode": "disarm"
    }
}
```

* **Visual-only status (`not_ready` = orange LED, `in_alarm` = red LED):**
```json
{
    "arm_mode": {
        "mode": "not_ready"
    }
}
```
```json
{
    "arm_mode": {
        "mode": "in_alarm"
    }
}
```

### Arming/Disarming from the keypad
When an attempt to set arm mode is done on the keypad, Zigbee2MQTT will publish the following payload to topic `zigbee2mqtt/FRIENDLY_NAME`:

```json
{
    "action": "arm_all_zones",
    "action_code": "123",
    "action_zone": 0,
    "action_transaction": 99
}
```

The automation server must validate the request and send a notification to the keypad, confirming or denying the request.

Do so by sending the following payload to `zigbee2mqtt/FRIENDLY_NAME/set`:

```json
{
    "arm_mode": {
        "transaction": 99,
        "mode": "arm_all_zones"
    }
}
```
Valid `mode` values are `disarm`, `arm_day_zones`, `arm_night_zones`, `arm_all_zones`, `invalid_code`, `not_ready`, `already_disarmed`.

The automation server must follow the notification with an actual change to the correct arm mode. For the example above, the server should respond with `arming_away` (or `exit_delay` when using a custom converter) including `seconds` and `audible_notif`, count the elapsed time (e.g. 30 secs), then change mode again to `arm_all_zones` (see "Arming/Disarming from the server" section above).
<!-- Notes END: Do not edit below this line -->



## Options
*[How to use device type specific configuration](../guide/configuration/devices-groups.md#specific-device-options)*

* `temperature_calibration`: Calibrates the temperature value (absolute offset), takes into effect on next report of device. The value must be a number.

* `temperature_precision`: Number of digits after decimal point for temperature, takes into effect on next report of device. This option can only decrease the precision, not increase it. The value must be a number with a minimum value of `0` and with a maximum value of `3`

* `occupancy_timeout`: Time in seconds after which occupancy is cleared after detecting it (default 90 seconds). The value must be a number with a minimum value of `0`


## Exposes

### Battery (numeric)
Remaining battery in %, can take up to 24 hours before reported.
Value can be found in the published state on the `battery` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The minimal value is `0` and the maximum value is `100`.
The unit of this value is `%`.

### Voltage (numeric)
Voltage of the battery in millivolts.
Value can be found in the published state on the `voltage` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The unit of this value is `mV`.

### Occupancy (binary)
Indicates whether the device detected occupancy.
Value can be found in the published state on the `occupancy` property.
It's not possible to read (`/get`) or write (`/set`) this value.
If value equals `true` occupancy is ON, if `false` OFF.

### Battery low (binary)
Indicates if the battery of this device is almost empty.
Value can be found in the published state on the `battery_low` property.
It's not possible to read (`/get`) or write (`/set`) this value.
If value equals `true` battery low is ON, if `false` OFF.

### Tamper (binary)
Indicates whether the device is tampered.
Value can be found in the published state on the `tamper` property.
It's not possible to read (`/get`) or write (`/set`) this value.
If value equals `true` tamper is ON, if `false` OFF.

### Presence (binary)
Indicates whether the device detected presence.
Value can be found in the published state on the `presence` property.
It's not possible to read (`/get`) or write (`/set`) this value.
If value equals `true` presence is ON, if `false` OFF.

### Contact (binary)
Indicates if the contact is closed (= true) or open (= false).
Value can be found in the published state on the `contact` property.
It's not possible to read (`/get`) or write (`/set`) this value.
If value equals `false` contact is ON, if `true` OFF.

### Temperature (numeric)
Measured temperature value.
Value can be found in the published state on the `temperature` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The unit of this value is `°C`.

### Action code (numeric)
Pin code introduced..
Value can be found in the published state on the `action_code` property.
It's not possible to read (`/get`) or write (`/set`) this value.

### Action transaction (numeric)
Last action transaction number..
Value can be found in the published state on the `action_transaction` property.
It's not possible to read (`/get`) or write (`/set`) this value.

### Action zone (text)
Alarm zone. Default value 0.
Value can be found in the published state on the `action_zone` property.
It's not possible to read (`/get`) or write (`/set`) this value.

### Arm mode (composite)
Can be set by publishing to `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"arm_mode": {"mode": "VALUE", "transaction": VALUE, "delay": VALUE, "audiblenotif": VALUE}}`
- `mode` (enum): Arm mode allowed values: `disarm`, `arm_day_zones`, `arm_night_zones`, `arm_all_zones`, `exit_delay`, `entry_delay`, `not_ready`, `in_alarm`, `arming_stay`, `arming_night`, `arming_away`, `invalid_code`, `already_disarmed`
- `transaction` (numeric): Transaction number, only set this when responding to an action of the keypad 
- `delay` (numeric): Countdown for exit_delay and entry_delay max value is 255, unit is s
- `audiblenotif` (numeric): Audible notification (0 = mute, 1 = default) max value is 255

### Action (enum)
Triggered action (e.g. a button click).
Value can be found in the published state on the `action` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The possible values are: `disarm`, `arm_day_zones`, `identify`, `arm_night_zones`, `arm_all_zones`, `exit_delay`, `emergency`.

