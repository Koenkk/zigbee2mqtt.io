---
title: "SONOFF MINI-ZB2GS control via MQTT"
description: "Integrate your SONOFF MINI-ZB2GS via Zigbee2MQTT with whatever smart home infrastructure you are using without the vendor's bridge or gateway."
addedAt: 2025-10-31T19:12:27
pageClass: device-page
---

<!-- !!!! -->
<!-- ATTENTION: This file is auto-generated through docgen! -->
<!-- You can only edit the "Notes"-Section between the two comment lines "Notes BEGIN" and "Notes END". -->
<!-- Do not use h1 or h2 heading within "## Notes"-Section. -->
<!-- !!!! -->

# SONOFF MINI-ZB2GS

|     |     |
|-----|-----|
| Model | MINI-ZB2GS  |
| Vendor  | [SONOFF](/supported-devices/#v=SONOFF)  |
| Description | Zigbee dual-channel smart switch |
| Exposes | action, switch (state), power_on_behavior, external_trigger_mode, detach_relay_mode, inching_control_set, network_indicator, turbo_mode, delayed_power_on_state_channel_1, delayed_power_on_state_channel_2, delayed_power_on_time, programmable_stepper_seq1, programmable_stepper_seq2, programmable_stepper_seq3, programmable_stepper_seq4 |
| Picture | ![SONOFF MINI-ZB2GS](https://www.zigbee2mqtt.io/images/devices/MINI-ZB2GS.png) |



<!-- Notes BEGIN: You can edit here. Add "## Notes" headline if not already present. -->
## Notes

### Firmware

The v1.1.2 update adds new features and fixes previously mentioned issues. (More info [in this thread](https://github.com/Koenkk/zigbee-OTA/pull/1377))

> 1. Added support for Scenes, Groups, and On with Timed Off.
> 2. Improved Zigbee Binding functionality, supporting both binding source and target roles.
> 3. Added double-click and long-press event reporting in Relay Detach mode, and separate Follow ON/OFF event reporting.
> 4. Improved dual-channel operation response and external switch reliability.
> 5. Improved connection stability and external switch pairing mechanism.
<!-- Notes END: Do not edit below this line -->


## OTA updates
This device supports OTA updates, for more information see [OTA updates](../guide/usage/ota_updates.md).


## Options
*[How to use device type specific configuration](../guide/configuration/devices-groups.md#specific-device-options)*

* `state_action`: State actions will also be published as 'action' when true (default false). The value must be `true` or `false`


## Exposes

### Action (enum)
Triggered action (e.g. a button click).
Value can be found in the published state on the `action` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The possible values are: `toggle_l1`, `toggle_l2`, `double_click_l1`, `double_click_l2`, `long_press_l1`, `long_press_l2`, `switch_on_l1`, `switch_on_l2`, `switch_off_l1`, `switch_off_l2`.

### Switch (l1 endpoint)
The current state of this switch is in the published state under the `state_l1` property (value is `ON` or `OFF`).
To control this switch publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"state_l1": "ON"}`, `{"state_l1": "OFF"}` or `{"state_l1": "TOGGLE"}`.
To read the current state of this switch publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"state_l1": ""}`.

#### On with timed off
When setting the state to ON, it might be possible to specify an automatic shutoff after a certain amount of time. To do this add an additional property `on_time` to the payload which is the time in seconds the state should remain on.
Additionally an `off_wait_time` property can be added to the payload to specify the cooldown time in seconds when the switch will not answer to other on with timed off commands.
Support depends on the switch firmware. Some devices might require both `on_time` and `off_wait_time` to work
Examples : `{"state" : "ON", "on_time": 300}`, `{"state" : "ON", "on_time": 300, "off_wait_time": 120}`.

### Switch (l2 endpoint)
The current state of this switch is in the published state under the `state_l2` property (value is `ON` or `OFF`).
To control this switch publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"state_l2": "ON"}`, `{"state_l2": "OFF"}` or `{"state_l2": "TOGGLE"}`.
To read the current state of this switch publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"state_l2": ""}`.

#### On with timed off
When setting the state to ON, it might be possible to specify an automatic shutoff after a certain amount of time. To do this add an additional property `on_time` to the payload which is the time in seconds the state should remain on.
Additionally an `off_wait_time` property can be added to the payload to specify the cooldown time in seconds when the switch will not answer to other on with timed off commands.
Support depends on the switch firmware. Some devices might require both `on_time` and `off_wait_time` to work
Examples : `{"state" : "ON", "on_time": 300}`, `{"state" : "ON", "on_time": 300, "off_wait_time": 120}`.

### Power-on behavior (enum, l1 endpoint)
Controls the behavior when the device is powered on after power loss.
Value can be found in the published state on the `power_on_behavior_l1` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"power_on_behavior_l1": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"power_on_behavior_l1": "VALUE"}`.
The possible values are: `off`, `on`, `toggle`, `previous`.

### Power-on behavior (enum, l2 endpoint)
Controls the behavior when the device is powered on after power loss.
Value can be found in the published state on the `power_on_behavior_l2` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"power_on_behavior_l2": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"power_on_behavior_l2": "VALUE"}`.
The possible values are: `off`, `on`, `toggle`, `previous`.

### External trigger mode (enum, l1 endpoint)
External trigger mode, which can be one of edge, pulse, following(off), following(on). The appropriate triggering mode can be selected according to the type of external switch to achieve a better use experience..
Value can be found in the published state on the `external_trigger_mode_l1` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"external_trigger_mode_l1": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"external_trigger_mode_l1": "VALUE"}`.
The possible values are: `edge`, `pulse`, `following(off)`, `following(on)`.

### External trigger mode (enum, l2 endpoint)
External trigger mode, which can be one of edge, pulse, following(off), following(on). The appropriate triggering mode can be selected according to the type of external switch to achieve a better use experience..
Value can be found in the published state on the `external_trigger_mode_l2` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"external_trigger_mode_l2": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"external_trigger_mode_l2": "VALUE"}`.
The possible values are: `edge`, `pulse`, `following(off)`, `following(on)`.

### Detach relay mode (composite)
Relay separation mode. Can be used when the load is a smart device (such as smart light), when we control the wall switch, do not want to turn off the power of the smart light, but through a scene command to control the smart light on or off, then we can enable the relay separation mode..
Can be set by publishing to `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"detach_relay_mode": {"detach_relay_outlet1": "VALUE", "detach_relay_outlet2": "VALUE"}}`
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"detach_relay_mode": ""}`.
- `detach_relay_outlet1` (binary): Enable/disable detach relay. allowed values: `ENABLE` or `DISABLE`
- `detach_relay_outlet2` (binary): Enable/disable detach relay. allowed values: `ENABLE` or `DISABLE`

### Inching control set (composite, l1 endpoint)
Device Inching function Settings. The device will automatically turn off (turn on) after each turn on (turn off) for a specified period of time..
Can be set by publishing to `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"inching_control_set_l1": {"inching_control_l1": "VALUE", "inching_time_l1": VALUE, "inching_mode_l1": "VALUE"}}`
- `inching_control` (binary): Enable/disable inching function. allowed values: `ENABLE` or `DISABLE`
- `inching_time` (numeric): Delay time for executing a inching action. min value is 0.5, max value is 3599.5, unit is seconds
- `inching_mode` (binary): Set inching off or inching on mode. OFF: turn off automatically after each turn on. ON: turn on automatically after each turn off. Defaults to ON when omitted. allowed values: `ON` or `OFF`

### Inching control set (composite, l2 endpoint)
Device Inching function Settings. The device will automatically turn off (turn on) after each turn on (turn off) for a specified period of time..
Can be set by publishing to `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"inching_control_set_l2": {"inching_control_l2": "VALUE", "inching_time_l2": VALUE, "inching_mode_l2": "VALUE"}}`
- `inching_control` (binary): Enable/disable inching function. allowed values: `ENABLE` or `DISABLE`
- `inching_time` (numeric): Delay time for executing a inching action. min value is 0.5, max value is 3599.5, unit is seconds
- `inching_mode` (binary): Set inching off or inching on mode. OFF: turn off automatically after each turn on. ON: turn on automatically after each turn off. Defaults to ON when omitted. allowed values: `ON` or `OFF`

### Network indicator (binary)
Network indicator settings, turn off/on the blue online status network indicator..
Value can be found in the published state on the `network_indicator` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"network_indicator": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"network_indicator": VALUE}`.
If value equals `true` network indicator is ON, if `false` OFF.

### Turbo mode (binary)
Enable/disable Radio power turbo mode.
Value can be found in the published state on the `turbo_mode` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"turbo_mode": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"turbo_mode": VALUE}`.
If value equals `true` turbo mode is ON, if `false` OFF.

### Delayed power on state channel 1 (binary, l1 endpoint)
Delayed Power-on State(Channel 1).
Value can be found in the published state on the `delayed_power_on_state_channel_1_l1` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"delayed_power_on_state_channel_1_l1": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"delayed_power_on_state_channel_1_l1": VALUE}`.
If value equals `true` delayed power on state channel 1 is ON, if `false` OFF.

### Delayed power on state channel 2 (binary, l2 endpoint)
Delayed Power-on State(Channel 2).
Value can be found in the published state on the `delayed_power_on_state_channel_2_l2` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"delayed_power_on_state_channel_2_l2": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"delayed_power_on_state_channel_2_l2": VALUE}`.
If value equals `true` delayed power on state channel 2 is ON, if `false` OFF.

### Delayed power on time (numeric, l1 endpoint)
Delayed Power-on time.
Value can be found in the published state on the `delayed_power_on_time_l1` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"delayed_power_on_time_l1": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"delayed_power_on_time_l1": VALUE}`.
The minimal value is `0.5` and the maximum value is `3599.5`.
The unit of this value is `seconds`.

### Delayed power on time (numeric, l2 endpoint)
Delayed Power-on time.
Value can be found in the published state on the `delayed_power_on_time_l2` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"delayed_power_on_time_l2": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"delayed_power_on_time_l2": VALUE}`.
The minimal value is `0.5` and the maximum value is `3599.5`.
The unit of this value is `seconds`.

### Programmable stepper seq1 (composite)
Configure programmable stepper sequence 1..
Can be set by publishing to `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"programmable_stepper_seq1": {"enable_stepper": VALUE, "switch_outlet": VALUE, "enable_double_press": VALUE, "double_press_interval": VALUE, "step_1": VALUE, "step_2": VALUE, "step_3": VALUE, "step_4": VALUE}}`
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"programmable_stepper_seq1": ""}`.
- `enable_stepper` (binary): Enable/disable the stepper sequence. allowed values: `true` or `false`
- `switch_outlet` (numeric): The outlet channel of the external trigger switch bound to this sequence. min value is 1, max value is 2
- `enable_double_press` (binary): Enable/disable double press to switch steps. allowed values: `true` or `false`
- `double_press_interval` (numeric): Set the double press interval for step switching. max value is 32767, unit is ms
- `step_1` (composite) 
- `step_2` (composite) 
- `step_3` (composite) 
- `step_4` (composite) 

### Programmable stepper seq2 (composite)
Configure programmable stepper sequence 2..
Can be set by publishing to `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"programmable_stepper_seq2": {"enable_stepper": VALUE, "switch_outlet": VALUE, "enable_double_press": VALUE, "double_press_interval": VALUE, "step_1": VALUE, "step_2": VALUE, "step_3": VALUE, "step_4": VALUE}}`
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"programmable_stepper_seq2": ""}`.
- `enable_stepper` (binary): Enable/disable the stepper sequence. allowed values: `true` or `false`
- `switch_outlet` (numeric): The outlet channel of the external trigger switch bound to this sequence. min value is 1, max value is 2
- `enable_double_press` (binary): Enable/disable double press to switch steps. allowed values: `true` or `false`
- `double_press_interval` (numeric): Set the double press interval for step switching. max value is 32767, unit is ms
- `step_1` (composite) 
- `step_2` (composite) 
- `step_3` (composite) 
- `step_4` (composite) 

### Programmable stepper seq3 (composite)
Configure programmable stepper sequence 3..
Can be set by publishing to `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"programmable_stepper_seq3": {"enable_stepper": VALUE, "switch_outlet": VALUE, "enable_double_press": VALUE, "double_press_interval": VALUE, "step_1": VALUE, "step_2": VALUE, "step_3": VALUE, "step_4": VALUE}}`
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"programmable_stepper_seq3": ""}`.
- `enable_stepper` (binary): Enable/disable the stepper sequence. allowed values: `true` or `false`
- `switch_outlet` (numeric): The outlet channel of the external trigger switch bound to this sequence. min value is 1, max value is 2
- `enable_double_press` (binary): Enable/disable double press to switch steps. allowed values: `true` or `false`
- `double_press_interval` (numeric): Set the double press interval for step switching. max value is 32767, unit is ms
- `step_1` (composite) 
- `step_2` (composite) 
- `step_3` (composite) 
- `step_4` (composite) 

### Programmable stepper seq4 (composite)
Configure programmable stepper sequence 4..
Can be set by publishing to `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"programmable_stepper_seq4": {"enable_stepper": VALUE, "switch_outlet": VALUE, "enable_double_press": VALUE, "double_press_interval": VALUE, "step_1": VALUE, "step_2": VALUE, "step_3": VALUE, "step_4": VALUE}}`
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"programmable_stepper_seq4": ""}`.
- `enable_stepper` (binary): Enable/disable the stepper sequence. allowed values: `true` or `false`
- `switch_outlet` (numeric): The outlet channel of the external trigger switch bound to this sequence. min value is 1, max value is 2
- `enable_double_press` (binary): Enable/disable double press to switch steps. allowed values: `true` or `false`
- `double_press_interval` (numeric): Set the double press interval for step switching. max value is 32767, unit is ms
- `step_1` (composite) 
- `step_2` (composite) 
- `step_3` (composite) 
- `step_4` (composite) 

