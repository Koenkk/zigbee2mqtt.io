---
title: "Bosch BMCT-RZ control via MQTT"
description: "Integrate your Bosch BMCT-RZ via Zigbee2MQTT with whatever smart home infrastructure you are using without the vendor's bridge or gateway."
addedAt: 2024-01-07T12:36:48
pageClass: device-page
---

<!-- !!!! -->
<!-- ATTENTION: This file is auto-generated through docgen! -->
<!-- You can only edit the "Notes"-Section between the two comment lines "Notes BEGIN" and "Notes END". -->
<!-- Do not use h1 or h2 heading within "## Notes"-Section. -->
<!-- !!!! -->

# Bosch BMCT-RZ

|     |     |
|-----|-----|
| Model | BMCT-RZ  |
| Vendor  | [Bosch](/supported-devices/#v=Bosch)  |
| Description | Relay (potential free) |
| Exposes | switch (state), actuator_type |
| Picture | ![Bosch BMCT-RZ](https://www.zigbee2mqtt.io/images/devices/BMCT-RZ.png) |



<!-- Notes BEGIN: You can edit here. Add "## Notes" headline if not already present. -->
## Notes

This device needs an zigbee-3.0 capable coordinator (will not work with cc2531-based coordinators)! 

### Pairing
To pair this device you have to install the device via its installation code. The installation code can be obtained by scanning the QR-code on the device with your smartphone. Then get the device into pairing mode. In zigbee2mqtt navigate to "Settings" --> "Tools" and click on "Add install code". Paste the code you got from the QR-code and confirm by clicking "OK", then ensure permit joining is active. Wait for your device to be joined.

### Firmware
With firmware 2.04.00, configuring the device fails, the switch type cannot be changed and the auto-off settings are missing. In this case, perform an OTA update and then reconfigure the device. Firmware 2.13.00 works.


### Configuration
The device can operate either as an on/off relay (`switch`, default) or as an impulse relay (`pulsed`), e.g. for garage door openers. The device mode can be set via the frontend or by publishing `{"device_mode": "switch"}` or `{"device_mode": "pulsed"}` to `zigbee2mqtt/FRIENDLY_NAME/set`. Changing the device mode resets some of the other settings, so set it first.

In `pulsed` mode the relay switches on for the time set in `pulse_length` (0.5 to 20 seconds). Sending `ON` again or holding a connected button does not extend the pulse, while pressing the button again ends it early. Only use the switch types `button` or `none` in this mode.

### Factory reset
To reset the device to factory settings, press and hold the device's system button until the device's LED starts flashing orange. Release the button and press and hold it again until the LED lights up green. Release the button.
<!-- Notes END: Do not edit below this line -->


## OTA updates
This device supports OTA updates, for more information see [OTA updates](../guide/usage/ota_updates.md).


## Options
*[How to use device type specific configuration](../guide/configuration/devices-groups.md#specific-device-options)*

* `state_action`: State actions will also be published as 'action' when true (default false). The value must be `true` or `false`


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

### Actuator type (enum)
Select the appropriate actuator type so that the connected device can be controlled correctly..
Value can be found in the published state on the `actuator_type` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"actuator_type": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"actuator_type": "VALUE"}`.
The possible values are: `normally_closed`, `normally_open`.

