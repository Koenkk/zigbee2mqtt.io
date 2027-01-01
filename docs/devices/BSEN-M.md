---
title: "Bosch BSEN-M control via MQTT"
description: "Integrate your Bosch BSEN-M via Zigbee2MQTT with whatever smart home infrastructure you are using without the vendor's bridge or gateway."
addedAt: 2025-09-30T19:37:28
pageClass: device-page
---

<!-- !!!! -->
<!-- ATTENTION: This file is auto-generated through docgen! -->
<!-- You can only edit the "Notes"-Section between the two comment lines "Notes BEGIN" and "Notes END". -->
<!-- Do not use h1 or h2 heading within "## Notes"-Section. -->
<!-- !!!! -->

# Bosch BSEN-M

|     |     |
|-----|-----|
| Model | BSEN-M  |
| Vendor  | [Bosch](/supported-devices/#v=Bosch)  |
| Description | Motion detector |
| Exposes | tamper, occupancy, voltage, battery_low, sensitivity_level, test_mode, illuminance, temperature |
| Picture | ![Bosch BSEN-M](https://www.zigbee2mqtt.io/images/devices/BSEN-M.png) |



<!-- Notes BEGIN: You can edit here. Add "## Notes" headline if not already present. -->
## Notes

### Pairing
To pair this device you have to install the device via its installation code. The installation code can be obtained by scanning the QR-code on the inside of the battery cover with your smartphone. Then get the device into pairing mode. In zigbee2mqtt navigate to  "Settings" --> "Tools" and click on "Add install code". Paste the code you got from the QR-code and confirm by clicking "OK", then ensure permit joining is active. Wait for your device to be joined.

**Warning**: If you are not using one of the common Zigbee channels you will have trouble pairing this device. The original Bosch Smart Home Controller support channels 11, 14, 15, 20, 25. These will most likely also work with the BSEN-M. So if you have trouble pairing the device (you will not see anything in the logs at all) check your Zigbee channel!


### Factory resetting
To factory reset the device remove the battery cage. While pressing and holding the device's back/tamper button, insert the battery cage. As soon as the device's LED is starting to blink orange, release the button and press and hold it again until the device's LED is lighting up green. The device will reboot. [Watch on YouTube](https://www.youtube.com/watch?v=rEgb-Jv0C8M)
<!-- Notes END: Do not edit below this line -->



## Options
*[How to use device type specific configuration](../guide/configuration/devices-groups.md#specific-device-options)*

* `illuminance_calibration`: Calibrates the illuminance value (percentual offset), takes into effect on next report of device. The value must be a number.

* `temperature_calibration`: Calibrates the temperature value (absolute offset), takes into effect on next report of device. The value must be a number.

* `temperature_precision`: Number of digits after decimal point for temperature, takes into effect on next report of device. This option can only decrease the precision, not increase it. The value must be a number with a minimum value of `0` and with a maximum value of `3`

* `illuminance_raw`: Expose the raw illuminance value. The value must be `true` or `false`


## Exposes

### Tamper state (binary)
Indicates whether the device is tampered.
Value can be found in the published state on the `tamper` property.
It's not possible to read (`/get`) or write (`/set`) this value.
If value equals `true` tamper state is ON, if `false` OFF.

### Occupancy state (binary)
Indicates whether the device detected any motion in the surroundings.
Value can be found in the published state on the `occupancy` property.
It's not possible to read (`/get`) or write (`/set`) this value.
If value equals `true` occupancy state is ON, if `false` OFF.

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

### Sensitivity level (enum)
Specifies the selected sensitivity level on the back of the device (either 'pet immunity' or 'sneak-by guard')..
Value can be found in the published state on the `sensitivity_level` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"sensitivity_level": ""}`.
It's not possible to write (`/set`) this value.
The possible values are: `pet_immunity`, `sneak_by_guard`, `unknown`.

### Test mode (binary)
Activates the test mode. In this mode, the device blinks on every detected motion without any wait time in between to verify the installation. Please keep in mind that it can take up to 45 seconds for the test mode to be activated..
Value can be found in the published state on the `test_mode` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"test_mode": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"test_mode": "VALUE"}`.
If value equals `ON` test mode is ON, if `OFF` OFF.

### Illuminance (numeric)
Measured illuminance. 0 = too low to be measured.
Value can be found in the published state on the `illuminance` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"illuminance": ""}`.
It's not possible to write (`/set`) this value.
The unit of this value is `lx`.

### Temperature (numeric)
Measured temperature value.
Value can be found in the published state on the `temperature` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"temperature": ""}`.
It's not possible to write (`/set`) this value.
The unit of this value is `°C`.

