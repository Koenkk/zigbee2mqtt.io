---
title: "Custom devices (DiY) ZBee213 control via MQTT"
description: "Integrate your Custom devices (DiY) ZBee213 via Zigbee2MQTT with whatever smart home infrastructure you are using without the vendor's bridge or gateway."
addedAt: 2026-12-31T16:51:17.943Z
pageClass: device-page
---

<!-- !!!! -->
<!-- ATTENTION: This file is auto-generated through docgen! -->
<!-- You can only edit the "Notes"-Section between the two comment lines "Notes BEGIN" and "Notes END". -->
<!-- Do not use h1 or h2 heading within "## Notes"-Section. -->
<!-- !!!! -->

# Custom devices (DiY) ZBee213

|     |     |
|-----|-----|
| Model | ZBee213  |
| Vendor  | [Custom devices (DiY)](/supported-devices/#v=Custom%20devices%20(DiY))  |
| Description | Hanshow 2.13" Stellar / 2.3" Polaris Pro 230SQ-N e-paper tag (ZBee213 Zigbee 3.0 firmware) |
| Exposes | layout, rotation, icon, line1, line2, line3, line4, custom_image, accent, invert, notify_led, panel_status, panel_temp, panel_temp_raw, panel_timeouts, refresh_seq, battery, voltage, identify, action |
| Picture | ![Custom devices (DiY) ZBee213](https://www.zigbee2mqtt.io/images/devices/ZBee213.png) |



<!-- Notes BEGIN: You can edit here. Add "## Notes" headline if not already present. -->


<!-- Notes END: Do not edit below this line -->


## OTA updates
This device supports OTA updates, for more information see [OTA updates](../guide/usage/ota_updates.md).


## Options
*[How to use device type specific configuration](../guide/configuration/devices-groups.md#specific-device-options)*

* `identify_timeout`: Sets the duration of the identification procedure in seconds (i.e., how long the device would flash).The value ranges from 1 to 30 seconds (default: 3). The value must be a number with a minimum value of `1` and with a maximum value of `30`


## Exposes

### Layout (enum)
Value can be found in the published state on the `layout` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"layout": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"layout": "VALUE"}`.
The possible values are: `classic`, `sensor`, `alert`, `qr`, `chart`, `custom`, `dashboard`.

### Rotation (enum)
Value can be found in the published state on the `rotation` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"rotation": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"rotation": "VALUE"}`.
The possible values are: `0`, `90`, `180`, `270`.

### Icon (enum)
Value can be found in the published state on the `icon` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"icon": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"icon": "VALUE"}`.
The possible values are: `none`, `thermometer`, `humidity`, `door_open`, `door_closed`, `window_open`, `lock`, `unlock`, `sun`, `cloud`, `rain`, `snow`, `trash`, `washer`, `water_drop`, `flame`, `wifi`, `battery_low`, `alert`, `check`, `cross`, `bell`, `lightbulb`, `plug`, `home`, `battery_full`, `motion`, `garage`, `fan`, `air`, `moon`, `mail`, `energy`.

### Line1 (text)
Value can be found in the published state on the `line1` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"line1": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"line1": "VALUE"}`.

### Line2 (text)
Value can be found in the published state on the `line2` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"line2": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"line2": "VALUE"}`.

### Line3 (text)
Value can be found in the published state on the `line3` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"line3": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"line3": "VALUE"}`.

### Line4 (text)
Value can be found in the published state on the `line4` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"line4": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"line4": "VALUE"}`.

### Custom image (text)
Value will **not** be published in the state.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"custom_image": "VALUE"}`.

### Accent (enum)
Value can be found in the published state on the `accent` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"accent": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"accent": "VALUE"}`.
The possible values are: `normal`, `yellow`, `red`.

### Invert (binary)
Value can be found in the published state on the `invert` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"invert": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"invert": VALUE}`.
If value equals `true` invert is ON, if `false` OFF.

### Notify led (enum)
Value will **not** be published in the state.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"notify_led": "VALUE"}`.
The possible values are: `off`, `red`, `green`, `blue`, `yellow`.

### Panel status (enum)
Value can be found in the published state on the `panel_status` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The possible values are: `ok`, `refreshing`, `low_battery_skip`, `busy_timeout`, `qr_error`, `img_error`.

### Panel temp (numeric)
Value can be found in the published state on the `panel_temp` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The unit of this value is `°C`.

### Panel temp raw (numeric)
Value can be found in the published state on the `panel_temp_raw` property.
It's not possible to read (`/get`) or write (`/set`) this value.

### Panel timeouts (numeric)
Value can be found in the published state on the `panel_timeouts` property.
It's not possible to read (`/get`) or write (`/set`) this value.

### Refresh seq (numeric)
Value can be found in the published state on the `refresh_seq` property.
It's not possible to read (`/get`) or write (`/set`) this value.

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

### Identify (enum)
Initiate device identification.
Value will **not** be published in the state.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"identify": "VALUE"}`.
The possible values are: `identify`.

### Action (enum)
Triggered action (e.g. a button click).
Value can be found in the published state on the `action` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The possible values are: `toggle`.

