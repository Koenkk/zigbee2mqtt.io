---
title: "Salus Controls SQ610RFNH control via MQTT"
description: "Integrate your Salus Controls SQ610RFNH via Zigbee2MQTT with whatever smart home infrastructure you are using without the vendor's bridge or gateway."
addedAt: 2026-10-16T13:06:48
pageClass: device-page
---

<!-- !!!! -->
<!-- ATTENTION: This file is auto-generated through docgen! -->
<!-- You can only edit the "Notes"-Section between the two comment lines "Notes BEGIN" and "Notes END". -->
<!-- Do not use h1 or h2 heading within "## Notes"-Section. -->
<!-- !!!! -->

# Salus Controls SQ610RFNH

|     |     |
|-----|-----|
| Model | SQ610RFNH  |
| Vendor  | [Salus Controls](/supported-devices/#v=Salus%20Controls)  |
| Description | Quantum wireless thermostat |
| Exposes | climate (current_heating_setpoint, local_temperature, system_mode, running_state), humidity, battery, child_lock, temperature_offset, frost_setpoint, min_heat_setpoint, max_heat_setpoint, heat_control, display_resolution, wiring_centre_zones |
| Picture | ![Salus Controls SQ610RFNH](https://www.zigbee2mqtt.io/images/devices/SQ610RFNH.png) |



<!-- Notes BEGIN: You can edit here. Add "## Notes" headline if not already present. -->
## Notes

This device is also sold under the Neotherm brand in Denmark.

### Pairing
The thermostat only finishes pairing when the coordinator answers a Salus specific greeting, which this converter does.

1. Factory reset the thermostat.
2. Permit join on the whole network, with the thermostat close to a router or the coordinator: publish `{"time": 254}` to `zigbee2mqtt/bridge/request/permit_join`. Do not limit it to a Salus wiring centre: a thermostat associated with it 50+ times and never received the network key. In one test a router accepted the thermostat and dropped it again before the key exchange.
3. Start pairing on the thermostat.

### "Go to the Smart Home app"
After pairing, the display shows "go to the Smart Home app" and the buttons do nothing until the thermostat is paired with a receiver, such as a wiring centre zone. The Salus gateway behaves the same way. Readings and writes from Zigbee2MQTT work in that state.

#### Standalone / Direct Relay Workaround
If using the thermostat standalone (controlling heating directly via onboard relays, or without a Salus KL08RF wiring centre), you can bypass this lock screen:
1. In the initial first-boot setup wizard, select **NO** when prompted to connect to a network.
2. Complete the initial offline setup (language, system type, time, etc.) until the thermostat reaches the standard temperature home screen.
3. Hold the **✓** button for 3–5 seconds to enter the **Admin Settings** menu.
4. Select **Join Network** (or navigate to network settings to initiate pairing).
5. Enable `permit_join` in Zigbee2MQTT.

The thermostat will pair cleanly to Zigbee2MQTT while retaining the standard home screen and fully functioning physical buttons, avoiding the "go to the Smart Home app" lock.

### Wiring centre zones
`wiring_centre_zones` pairs the thermostat with zones of a wiring centre (KL08RF / it600WC) on the same Zigbee2MQTT network: the zone numbers 1 to 8 separated by commas, for example `1,4`, and `replace` in front, for example `replace 1,4`, to take over a zone that another thermostat holds. It is done when the wiring centre's zone table shows the thermostat in all the zones, and it fails if the table does not within 20 s per zone. There is no unpairing yet. Adding the wiring centre itself is on the [KL08RF](./KL08RF.md) page.

Underneath it sends the B47 command described in [PROTOCOL.md section 7](https://github.com/mikkelke/salus-zigbee/blob/main/PROTOCOL.md#7-wiring-centre-zone-pairing). It was tested with a KL08RF on the same Zigbee2MQTT network: pairing, several zones, and the zone relays following the thermostats' demand.

### Clock
The thermostat gets its clock and summer time from Zigbee2MQTT, in the time zone Zigbee2MQTT runs in. In Docker that is UTC unless `TZ` is set, for example `TZ=Europe/Copenhagen`.

### Slow writes
The thermostat is a battery powered sleepy end device. A write waits until it next polls its parent, about every 7 s, so a change can take up to about 30 s to be confirmed.

### Firmware updates
The firmware images are standard Zigbee OTA files (manufacturer 0x1078, image type 0x7A). An update from 0x50 to 0x54 took about 1.5 h. If the image you want is not in the OTA index yet, add it to a [local OTA index](../guide/usage/ota_updates.md#using-custom-firmware-files-or-index).

### Temperature resolution
A factory new thermostat reports the temperature in 0.5 °C steps, the resolution of its display. The thermostat can be set to 0.1 °C. `display_resolution` shows which one is set and sets it, 0.5 or 0.1. It is an admin setting, written with the same B11 as `heat_control`. `min_heat_setpoint` and `max_heat_setpoint` are written the same way. `max_heat_setpoint` has been written on real thermostats; `min_heat_setpoint` has not been tried yet.
<!-- Notes END: Do not edit below this line -->


## OTA updates
This device supports OTA updates, for more information see [OTA updates](../guide/usage/ota_updates.md).


## Options
*[How to use device type specific configuration](../guide/configuration/devices-groups.md#specific-device-options)*

* `humidity_calibration`: Calibrates the humidity value (absolute offset), takes into effect on next report of device. The value must be a number.

* `humidity_precision`: Number of digits after decimal point for humidity, takes into effect on next report of device. This option can only decrease the precision, not increase it. The value must be a number with a minimum value of `0` and with a maximum value of `3`


## Exposes

### Climate 
This climate device supports the following features: `current_heating_setpoint`, `local_temperature`, `system_mode`, `running_state`.
- `current_heating_setpoint`: Temperature setpoint. To control publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"current_heating_setpoint": VALUE}` where `VALUE` is the °C between `5` and `40`. Reading (`/get`) this attribute is not possible.
- `local_temperature`: Current temperature measured on the device (in °C). Reading (`/get`) this attribute is not possible.
- `system_mode`: Mode of this device. To control publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"system_mode": "VALUE"}` where `VALUE` is one of: `off`, `heat`, `cool`. Reading (`/get`) this attribute is not possible.
- `running_state`: The current running state. Possible values are: `idle`, `heat`. Reading (`/get`) this attribute is not possible.

### Humidity (numeric)
Measured relative humidity.
Value can be found in the published state on the `humidity` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The unit of this value is `%`.

### Battery (numeric)
Remaining battery in %, can take up to 24 hours before reported.
Value can be found in the published state on the `battery` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The minimal value is `0` and the maximum value is `100`.
The unit of this value is `%`.

### Child lock (binary)
Enables/disables physical input on the device.
Value can be found in the published state on the `child_lock` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"child_lock": "VALUE"}`.
If value equals `LOCK` child lock is ON, if `UNLOCK` OFF.

### Temperature offset (numeric)
Value can be found in the published state on the `temperature_offset` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"temperature_offset": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"temperature_offset": VALUE}`.
The minimal value is `-3.5` and the maximum value is `3.5`.
The unit of this value is `°C`.

### Frost setpoint (numeric)
Value can be found in the published state on the `frost_setpoint` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"frost_setpoint": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"frost_setpoint": VALUE}`.
The minimal value is `5` and the maximum value is `35`.
The unit of this value is `°C`.

### Min heat setpoint (numeric)
Value can be found in the published state on the `min_heat_setpoint` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"min_heat_setpoint": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"min_heat_setpoint": VALUE}`.
The minimal value is `5` and the maximum value is `39.5`.
The unit of this value is `°C`.

### Max heat setpoint (numeric)
Value can be found in the published state on the `max_heat_setpoint` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"max_heat_setpoint": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"max_heat_setpoint": VALUE}`.
The minimal value is `5.5` and the maximum value is `40`.
The unit of this value is `°C`.

### Heat control (enum)
Value can be found in the published state on the `heat_control` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"heat_control": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"heat_control": "VALUE"}`.
The possible values are: `itlc_ufh`, `itlc_rad`, `itlc_elect`, `span_0.25`, `span_0.5`, `thb_actuator`.

### Display resolution (enum)
Value can be found in the published state on the `display_resolution` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"display_resolution": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"display_resolution": "VALUE"}`.
The possible values are: `0.5`, `0.1`.

### Wiring centre zones (list)
Pairs the thermostat with these wiring centre zones, taking them over from any other thermostat.
Can be set by publishing to `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"wiring_centre_zones": []}`

