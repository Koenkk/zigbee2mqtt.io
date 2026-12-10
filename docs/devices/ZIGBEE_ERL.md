---
title: "EDFLab ZIGBEE_ERL control via MQTT"
description: "Integrate your EDFLab ZIGBEE_ERL via Zigbee2MQTT with whatever smart home infrastructure you are using without the vendor's bridge or gateway."
addedAt: 2026-12-01T14:10:59.648Z
pageClass: device-page
---

<!-- !!!! -->
<!-- ATTENTION: This file is auto-generated through docgen! -->
<!-- You can only edit the "Notes"-Section between the two comment lines "Notes BEGIN" and "Notes END". -->
<!-- Do not use h1 or h2 heading within "## Notes"-Section. -->
<!-- !!!! -->

# EDFLab ZIGBEE_ERL

|     |     |
|-----|-----|
| Model | ZIGBEE_ERL  |
| Vendor  | [EDFLab](/supported-devices/#v=EDFLab)  |
| Description | Linky meter TIC interface |
| Exposes | switch (state), identify, pod, company_name, meter_serial_number, site_id, module_serial_number, meter_model, meter_type_id, data_quality_id, status, service_disconnect_reason, measurement_type, available_power, power_threshold, linky_mode_of_operation, current_tariff_label, current_tier_label, current_delivered_tier, active_register_tier_delivered, peak_start_time, peak_start_time_text, peak_end_time, peak_end_time_text, number_of_tiers_in_use, linky_peak_period_status, current_day_color, next_day_color, peak_period_prior_notice, on_peak, current_auxiliary_load_switch_state, aux_switch1_label, aux_switch2_label, aux_switch3_label, aux_switch4_label, aux_switch5_label, aux_switch6_label, aux_switch7_label, aux_switch8_label, current_summ_delivered, current_summ_received, current_tier1_summ_delivered, current_tier2_summ_delivered, current_tier3_summ_delivered, current_tier4_summ_delivered, current_tier5_summ_delivered, current_tier6_summ_delivered, current_reactive_summation_q1, current_reactive_summation_q2, current_reactive_summation_q3, current_reactive_summation_q4, instantaneous_demand, current_day_max_demand_delivered, current_day_max_demand_delivered_time, current_day_max_demand_delivered_time_text, current_day_max_demand_received, current_day_max_demand_received_time, current_day_max_demand_received_time_text, previous_day_max_demand_delivered, previous_day_max_demand_delivered_time, previous_day_max_demand_delivered_time_text, previous_day_max_demand_received, previous_day_max_demand_received_time, previous_day_max_demand_received_time_text, total_active_power, total_apparent_power, active_power, apparent_power, rms_current, rms_voltage, active_power_ph_b, apparent_power_ph_b, rms_current_ph_b, rms_voltage_ph_b, active_power_ph_c, apparent_power_ph_c, rms_current_ph_c, rms_voltage_ph_c, time, time_text, standard_time, standard_time_text, local_time, local_time_text, last_set_time, last_set_time_text, valid_until_time, valid_until_time_text, dst_start, dst_start_text, dst_end, dst_end_text, time_status, time_zone, dst_shift, extended_status, get_profile, get_snapshot, get_sampled_data, get_schedule, get_day_profile, get_schedule_cancellation, get_last_message, confirm_message, profile_data, snapshot_data, sampled_data, schedule_data, day_profile_data, schedule_cancellation, message_data |
| Picture | ![EDFLab ZIGBEE_ERL](https://www.zigbee2mqtt.io/images/devices/ZIGBEE_ERL.png) |



<!-- Notes BEGIN: You can edit here. Add "## Notes" headline if not already present. -->


<!-- Notes END: Do not edit below this line -->



## Options
*[How to use device type specific configuration](../guide/configuration/devices-groups.md#specific-device-options)*

* `time_sync_poll_interval`: Interval between two meter time synchronisations. 0 disables the synchronisation. The value must be a number with a minimum value of `0`

* `identify_timeout`: Sets the duration of the identification procedure in seconds (i.e., how long the device would flash).The value ranges from 1 to 30 seconds (default: 3). The value must be a number with a minimum value of `1` and with a maximum value of `30`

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

### Identify (enum)
Initiate device identification.
Value will **not** be published in the state.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"identify": "VALUE"}`.
The possible values are: `identify`.

### Pod (text)
Point of delivery identifier (PRM).
Value can be found in the published state on the `pod` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"pod": ""}`.
It's not possible to write (`/set`) this value.

### Company name (text)
Name of the energy supplier.
Value can be found in the published state on the `company_name` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"company_name": ""}`.
It's not possible to write (`/set`) this value.

### Meter serial number (text)
Meter serial number.
Value can be found in the published state on the `meter_serial_number` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"meter_serial_number": ""}`.
It's not possible to write (`/set`) this value.

### Site id (text)
Site identifier.
Value can be found in the published state on the `site_id` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"site_id": ""}`.
It's not possible to write (`/set`) this value.

### Module serial number (text)
Module serial number.
Value can be found in the published state on the `module_serial_number` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"module_serial_number": ""}`.
It's not possible to write (`/set`) this value.

### Meter model (text)
Meter model.
Value can be found in the published state on the `meter_model` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"meter_model": ""}`.
It's not possible to write (`/set`) this value.

### Meter type id (numeric)
Consumer or producer.
Value can be found in the published state on the `meter_type_id` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"meter_type_id": ""}`.
It's not possible to write (`/set`) this value.

### Data quality id (numeric)
Quality of the transmitted data.
Value can be found in the published state on the `data_quality_id` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"data_quality_id": ""}`.
It's not possible to write (`/set`) this value.

### Status (numeric)
Meter status flags.
Value can be found in the published state on the `status` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"status": ""}`.
It's not possible to write (`/set`) this value.

### Service disconnect reason (numeric)
Service disconnect reason.
Value can be found in the published state on the `service_disconnect_reason` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"service_disconnect_reason": ""}`.
It's not possible to write (`/set`) this value.

### Measurement type (numeric)
Single-phase or three-phase.
Value can be found in the published state on the `measurement_type` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"measurement_type": ""}`.
It's not possible to write (`/set`) this value.

### Available power (numeric)
Subscribed power.
Value can be found in the published state on the `available_power` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"available_power": ""}`.
It's not possible to write (`/set`) this value.
The unit of this value is `VA`.

### Power threshold (numeric)
Cut-off power.
Value can be found in the published state on the `power_threshold` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"power_threshold": ""}`.
It's not possible to write (`/set`) this value.
The unit of this value is `VA`.

### Linky mode of operation (numeric)
TIC mode: 0 is historique, 1 is standard.
Value can be found in the published state on the `linky_mode_of_operation` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"linky_mode_of_operation": ""}`.
It's not possible to write (`/set`) this value.

### Current tariff label (text)
Name of the tariff plan.
Value can be found in the published state on the `current_tariff_label` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"current_tariff_label": ""}`.
It's not possible to write (`/set`) this value.

### Current tier label (text)
Name of the tariff register in use.
Value can be found in the published state on the `current_tier_label` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"current_tier_label": ""}`.
It's not possible to write (`/set`) this value.

### Current delivered tier (numeric)
Tariff register currently in use.
Value can be found in the published state on the `current_delivered_tier` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"current_delivered_tier": ""}`.
It's not possible to write (`/set`) this value.

### Active register tier delivered (numeric)
Active delivered tariff register.
Value can be found in the published state on the `active_register_tier_delivered` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"active_register_tier_delivered": ""}`.
It's not possible to write (`/set`) this value.

### Peak start time (numeric)
Start of the mobile peak.
Value can be found in the published state on the `peak_start_time` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"peak_start_time": ""}`.
It's not possible to write (`/set`) this value.
The unit of this value is `s`.

### Peak start time text (text)
Start of the mobile peak, as Y-M-D HH:MM:SS.
Value can be found in the published state on the `peak_start_time_text` property.
It's not possible to read (`/get`) or write (`/set`) this value.

### Peak end time (numeric)
End of the mobile peak.
Value can be found in the published state on the `peak_end_time` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"peak_end_time": ""}`.
It's not possible to write (`/set`) this value.
The unit of this value is `s`.

### Peak end time text (text)
End of the mobile peak, as Y-M-D HH:MM:SS.
Value can be found in the published state on the `peak_end_time_text` property.
It's not possible to read (`/get`) or write (`/set`) this value.

### Number of tiers in use (numeric)
Number of tariff registers in use.
Value can be found in the published state on the `number_of_tiers_in_use` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"number_of_tiers_in_use": ""}`.
It's not possible to write (`/set`) this value.

### Linky peak period status (numeric)
Tempo colour and mobile peak status.
Value can be found in the published state on the `linky_peak_period_status` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"linky_peak_period_status": ""}`.
It's not possible to write (`/set`) this value.

### Current day color (text)
Tempo colour of the current day.
Value can be found in the published state on the `current_day_color` property.
It's not possible to read (`/get`) or write (`/set`) this value.

### Next day color (text)
Tempo colour of the next day.
Value can be found in the published state on the `next_day_color` property.
It's not possible to read (`/get`) or write (`/set`) this value.

### Peak period prior notice (text)
Mobile peak prior notice.
Value can be found in the published state on the `peak_period_prior_notice` property.
It's not possible to read (`/get`) or write (`/set`) this value.

### On peak (text)
Mobile peak in progress.
Value can be found in the published state on the `on_peak` property.
It's not possible to read (`/get`) or write (`/set`) this value.

### Current auxiliary load switch state (numeric)
State of the auxiliary load switches.
Value can be found in the published state on the `current_auxiliary_load_switch_state` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"current_auxiliary_load_switch_state": ""}`.
It's not possible to write (`/set`) this value.

### Aux switch1 label (text)
Label of auxiliary load switch 1.
Value can be found in the published state on the `aux_switch1_label` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"aux_switch1_label": ""}`.
It's not possible to write (`/set`) this value.

### Aux switch2 label (text)
Label of auxiliary load switch 2.
Value can be found in the published state on the `aux_switch2_label` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"aux_switch2_label": ""}`.
It's not possible to write (`/set`) this value.

### Aux switch3 label (text)
Label of auxiliary load switch 3.
Value can be found in the published state on the `aux_switch3_label` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"aux_switch3_label": ""}`.
It's not possible to write (`/set`) this value.

### Aux switch4 label (text)
Label of auxiliary load switch 4.
Value can be found in the published state on the `aux_switch4_label` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"aux_switch4_label": ""}`.
It's not possible to write (`/set`) this value.

### Aux switch5 label (text)
Label of auxiliary load switch 5.
Value can be found in the published state on the `aux_switch5_label` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"aux_switch5_label": ""}`.
It's not possible to write (`/set`) this value.

### Aux switch6 label (text)
Label of auxiliary load switch 6.
Value can be found in the published state on the `aux_switch6_label` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"aux_switch6_label": ""}`.
It's not possible to write (`/set`) this value.

### Aux switch7 label (text)
Label of auxiliary load switch 7.
Value can be found in the published state on the `aux_switch7_label` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"aux_switch7_label": ""}`.
It's not possible to write (`/set`) this value.

### Aux switch8 label (text)
Label of auxiliary load switch 8.
Value can be found in the published state on the `aux_switch8_label` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"aux_switch8_label": ""}`.
It's not possible to write (`/set`) this value.

### Current summ delivered (numeric)
Total delivered energy.
Value can be found in the published state on the `current_summ_delivered` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"current_summ_delivered": ""}`.
It's not possible to write (`/set`) this value.
The unit of this value is `Wh`.

### Current summ received (numeric)
Total received energy.
Value can be found in the published state on the `current_summ_received` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"current_summ_received": ""}`.
It's not possible to write (`/set`) this value.
The unit of this value is `Wh`.

### Current tier1 summ delivered (numeric)
Delivered energy, register 1.
Value can be found in the published state on the `current_tier1_summ_delivered` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"current_tier1_summ_delivered": ""}`.
It's not possible to write (`/set`) this value.
The unit of this value is `Wh`.

### Current tier2 summ delivered (numeric)
Delivered energy, register 2.
Value can be found in the published state on the `current_tier2_summ_delivered` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"current_tier2_summ_delivered": ""}`.
It's not possible to write (`/set`) this value.
The unit of this value is `Wh`.

### Current tier3 summ delivered (numeric)
Delivered energy, register 3.
Value can be found in the published state on the `current_tier3_summ_delivered` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"current_tier3_summ_delivered": ""}`.
It's not possible to write (`/set`) this value.
The unit of this value is `Wh`.

### Current tier4 summ delivered (numeric)
Delivered energy, register 4.
Value can be found in the published state on the `current_tier4_summ_delivered` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"current_tier4_summ_delivered": ""}`.
It's not possible to write (`/set`) this value.
The unit of this value is `Wh`.

### Current tier5 summ delivered (numeric)
Delivered energy, register 5.
Value can be found in the published state on the `current_tier5_summ_delivered` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"current_tier5_summ_delivered": ""}`.
It's not possible to write (`/set`) this value.
The unit of this value is `Wh`.

### Current tier6 summ delivered (numeric)
Delivered energy, register 6.
Value can be found in the published state on the `current_tier6_summ_delivered` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"current_tier6_summ_delivered": ""}`.
It's not possible to write (`/set`) this value.
The unit of this value is `Wh`.

### Current reactive summation q1 (numeric)
Reactive energy, quadrant 1.
Value can be found in the published state on the `current_reactive_summation_q1` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"current_reactive_summation_q1": ""}`.
It's not possible to write (`/set`) this value.
The unit of this value is `varh`.

### Current reactive summation q2 (numeric)
Reactive energy, quadrant 2.
Value can be found in the published state on the `current_reactive_summation_q2` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"current_reactive_summation_q2": ""}`.
It's not possible to write (`/set`) this value.
The unit of this value is `varh`.

### Current reactive summation q3 (numeric)
Reactive energy, quadrant 3.
Value can be found in the published state on the `current_reactive_summation_q3` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"current_reactive_summation_q3": ""}`.
It's not possible to write (`/set`) this value.
The unit of this value is `varh`.

### Current reactive summation q4 (numeric)
Reactive energy, quadrant 4.
Value can be found in the published state on the `current_reactive_summation_q4` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"current_reactive_summation_q4": ""}`.
It's not possible to write (`/set`) this value.
The unit of this value is `varh`.

### Instantaneous demand (numeric)
Instantaneous active power.
Value can be found in the published state on the `instantaneous_demand` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"instantaneous_demand": ""}`.
It's not possible to write (`/set`) this value.
The unit of this value is `W`.

### Current day max demand delivered (numeric)
Maximum delivered power of the current day.
Value can be found in the published state on the `current_day_max_demand_delivered` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"current_day_max_demand_delivered": ""}`.
It's not possible to write (`/set`) this value.
The unit of this value is `W`.

### Current day max demand delivered time (numeric)
Timestamp of the current day maximum delivered power.
Value can be found in the published state on the `current_day_max_demand_delivered_time` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"current_day_max_demand_delivered_time": ""}`.
It's not possible to write (`/set`) this value.
The unit of this value is `s`.

### Current day max demand delivered time text (text)
Timestamp of the current day maximum delivered power, as Y-M-D HH:MM:SS.
Value can be found in the published state on the `current_day_max_demand_delivered_time_text` property.
It's not possible to read (`/get`) or write (`/set`) this value.

### Current day max demand received (numeric)
Maximum received power of the current day.
Value can be found in the published state on the `current_day_max_demand_received` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"current_day_max_demand_received": ""}`.
It's not possible to write (`/set`) this value.
The unit of this value is `W`.

### Current day max demand received time (numeric)
Timestamp of the current day maximum received power.
Value can be found in the published state on the `current_day_max_demand_received_time` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"current_day_max_demand_received_time": ""}`.
It's not possible to write (`/set`) this value.
The unit of this value is `s`.

### Current day max demand received time text (text)
Timestamp of the current day maximum received power, as Y-M-D HH:MM:SS.
Value can be found in the published state on the `current_day_max_demand_received_time_text` property.
It's not possible to read (`/get`) or write (`/set`) this value.

### Previous day max demand delivered (numeric)
Maximum delivered power of the previous day.
Value can be found in the published state on the `previous_day_max_demand_delivered` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"previous_day_max_demand_delivered": ""}`.
It's not possible to write (`/set`) this value.
The unit of this value is `W`.

### Previous day max demand delivered time (numeric)
Timestamp of the previous day maximum delivered power.
Value can be found in the published state on the `previous_day_max_demand_delivered_time` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"previous_day_max_demand_delivered_time": ""}`.
It's not possible to write (`/set`) this value.
The unit of this value is `s`.

### Previous day max demand delivered time text (text)
Timestamp of the previous day maximum delivered power, as Y-M-D HH:MM:SS.
Value can be found in the published state on the `previous_day_max_demand_delivered_time_text` property.
It's not possible to read (`/get`) or write (`/set`) this value.

### Previous day max demand received (numeric)
Maximum received power of the previous day.
Value can be found in the published state on the `previous_day_max_demand_received` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"previous_day_max_demand_received": ""}`.
It's not possible to write (`/set`) this value.
The unit of this value is `W`.

### Previous day max demand received time (numeric)
Timestamp of the previous day maximum received power.
Value can be found in the published state on the `previous_day_max_demand_received_time` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"previous_day_max_demand_received_time": ""}`.
It's not possible to write (`/set`) this value.
The unit of this value is `s`.

### Previous day max demand received time text (text)
Timestamp of the previous day maximum received power, as Y-M-D HH:MM:SS.
Value can be found in the published state on the `previous_day_max_demand_received_time_text` property.
It's not possible to read (`/get`) or write (`/set`) this value.

### Total active power (numeric)
Total active power.
Value can be found in the published state on the `total_active_power` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"total_active_power": ""}`.
It's not possible to write (`/set`) this value.
The unit of this value is `W`.

### Total apparent power (numeric)
Total apparent power.
Value can be found in the published state on the `total_apparent_power` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"total_apparent_power": ""}`.
It's not possible to write (`/set`) this value.
The unit of this value is `VA`.

### Active power (numeric)
Active power, phase A.
Value can be found in the published state on the `active_power` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"active_power": ""}`.
It's not possible to write (`/set`) this value.
The unit of this value is `W`.

### Apparent power (numeric)
Apparent power, phase A.
Value can be found in the published state on the `apparent_power` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"apparent_power": ""}`.
It's not possible to write (`/set`) this value.
The unit of this value is `VA`.

### Rms current (numeric)
Current, phase A.
Value can be found in the published state on the `rms_current` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"rms_current": ""}`.
It's not possible to write (`/set`) this value.
The unit of this value is `A`.

### Rms voltage (numeric)
Voltage, phase A.
Value can be found in the published state on the `rms_voltage` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"rms_voltage": ""}`.
It's not possible to write (`/set`) this value.
The unit of this value is `V`.

### Active power ph b (numeric)
Active power, phase B.
Value can be found in the published state on the `active_power_ph_b` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"active_power_ph_b": ""}`.
It's not possible to write (`/set`) this value.
The unit of this value is `W`.

### Apparent power ph b (numeric)
Apparent power, phase B.
Value can be found in the published state on the `apparent_power_ph_b` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"apparent_power_ph_b": ""}`.
It's not possible to write (`/set`) this value.
The unit of this value is `VA`.

### Rms current ph b (numeric)
Current, phase B.
Value can be found in the published state on the `rms_current_ph_b` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"rms_current_ph_b": ""}`.
It's not possible to write (`/set`) this value.
The unit of this value is `A`.

### Rms voltage ph b (numeric)
Voltage, phase B.
Value can be found in the published state on the `rms_voltage_ph_b` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"rms_voltage_ph_b": ""}`.
It's not possible to write (`/set`) this value.
The unit of this value is `V`.

### Active power ph c (numeric)
Active power, phase C.
Value can be found in the published state on the `active_power_ph_c` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"active_power_ph_c": ""}`.
It's not possible to write (`/set`) this value.
The unit of this value is `W`.

### Apparent power ph c (numeric)
Apparent power, phase C.
Value can be found in the published state on the `apparent_power_ph_c` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"apparent_power_ph_c": ""}`.
It's not possible to write (`/set`) this value.
The unit of this value is `VA`.

### Rms current ph c (numeric)
Current, phase C.
Value can be found in the published state on the `rms_current_ph_c` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"rms_current_ph_c": ""}`.
It's not possible to write (`/set`) this value.
The unit of this value is `A`.

### Rms voltage ph c (numeric)
Voltage, phase C.
Value can be found in the published state on the `rms_voltage_ph_c` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"rms_voltage_ph_c": ""}`.
It's not possible to write (`/set`) this value.
The unit of this value is `V`.

### Time (numeric)
Meter time.
Value can be found in the published state on the `time` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"time": ""}`.
It's not possible to write (`/set`) this value.
The unit of this value is `s`.

### Time text (text)
Meter time, as Y-M-D HH:MM:SS.
Value can be found in the published state on the `time_text` property.
It's not possible to read (`/get`) or write (`/set`) this value.

### Standard time (numeric)
Standard time.
Value can be found in the published state on the `standard_time` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"standard_time": ""}`.
It's not possible to write (`/set`) this value.
The unit of this value is `s`.

### Standard time text (text)
Standard time, as Y-M-D HH:MM:SS.
Value can be found in the published state on the `standard_time_text` property.
It's not possible to read (`/get`) or write (`/set`) this value.

### Local time (numeric)
Local time of the meter.
Value can be found in the published state on the `local_time` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"local_time": ""}`.
It's not possible to write (`/set`) this value.
The unit of this value is `s`.

### Local time text (text)
Local time of the meter, as Y-M-D HH:MM:SS.
Value can be found in the published state on the `local_time_text` property.
It's not possible to read (`/get`) or write (`/set`) this value.

### Last set time (numeric)
Last time the meter clock was set.
Value can be found in the published state on the `last_set_time` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"last_set_time": ""}`.
It's not possible to write (`/set`) this value.
The unit of this value is `s`.

### Last set time text (text)
Last time the meter clock was set, as Y-M-D HH:MM:SS.
Value can be found in the published state on the `last_set_time_text` property.
It's not possible to read (`/get`) or write (`/set`) this value.

### Valid until time (numeric)
End of validity of the time.
Value can be found in the published state on the `valid_until_time` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"valid_until_time": ""}`.
It's not possible to write (`/set`) this value.
The unit of this value is `s`.

### Valid until time text (text)
End of validity of the time, as Y-M-D HH:MM:SS.
Value can be found in the published state on the `valid_until_time_text` property.
It's not possible to read (`/get`) or write (`/set`) this value.

### Dst start (numeric)
Start of daylight saving time.
Value can be found in the published state on the `dst_start` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"dst_start": ""}`.
It's not possible to write (`/set`) this value.
The unit of this value is `s`.

### Dst start text (text)
Start of daylight saving time, as Y-M-D HH:MM:SS.
Value can be found in the published state on the `dst_start_text` property.
It's not possible to read (`/get`) or write (`/set`) this value.

### Dst end (numeric)
End of daylight saving time.
Value can be found in the published state on the `dst_end` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"dst_end": ""}`.
It's not possible to write (`/set`) this value.
The unit of this value is `s`.

### Dst end text (text)
End of daylight saving time, as Y-M-D HH:MM:SS.
Value can be found in the published state on the `dst_end_text` property.
It's not possible to read (`/get`) or write (`/set`) this value.

### Time status (numeric)
Time synchronisation flags.
Value can be found in the published state on the `time_status` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"time_status": ""}`.
It's not possible to write (`/set`) this value.

### Time zone (numeric)
Time zone offset.
Value can be found in the published state on the `time_zone` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"time_zone": ""}`.
It's not possible to write (`/set`) this value.
The unit of this value is `s`.

### Dst shift (numeric)
Offset applied during daylight saving time.
Value can be found in the published state on the `dst_shift` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"dst_shift": ""}`.
It's not possible to write (`/set`) this value.
The unit of this value is `s`.

### Extended status (text)
Extended meter status flags, as hexadecimal.
Value can be found in the published state on the `extended_status` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"extended_status": ""}`.
It's not possible to write (`/set`) this value.

### Get profile (composite)
Requests the load curve. The answer is published in profile_data..
Can be set by publishing to `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"get_profile": {"interval_channel": VALUE, "end_time": VALUE, "number_of_periods": VALUE}}`
- `interval_channel` (numeric): 0 is delivered, 1 is received 
- `end_time` (numeric): End timestamp, in seconds since 1 January 2000 
- `number_of_periods` (numeric): Number of periods requested 

### Get snapshot (composite)
Requests a billing snapshot. The answer is published in snapshot_data..
Can be set by publishing to `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"get_snapshot": {"earliest_start_time": VALUE, "latest_end_time": VALUE, "offset": VALUE, "cause": VALUE}}`
- `earliest_start_time` (numeric): Earliest timestamp, in seconds since 1 January 2000 
- `latest_end_time` (numeric): Latest timestamp, in seconds since 1 January 2000 
- `offset` (numeric): Rank of the wanted snapshot, 0 is the most recent 
- `cause` (numeric): Cause bitmap, 65536 is a scheduled snapshot, 4294967295 requests them all 

### Get sampled data (composite)
Requests measurement samples. The answer is published in sampled_data..
Can be set by publishing to `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"get_sampled_data": {"sample_id": VALUE, "earliest_sample_time": VALUE, "type": VALUE, "number_of_samples": VALUE}}`
- `sample_id` (numeric): Identifier of the sample set 
- `earliest_sample_time` (numeric): Earliest timestamp, in seconds since 1 January 2000 
- `type` (numeric): Sample type, 4 is instantaneous demand 
- `number_of_samples` (numeric): Number of samples requested, 22 at most 

### Get schedule (composite)
Requests the tariff calendar. The answer is published in schedule_data..
Can be set by publishing to `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"get_schedule": {"earliest_start_time": VALUE, "min_issuer_event_id": VALUE, "number_of_schedules": VALUE, "schedule_type": VALUE}}`
- `earliest_start_time` (numeric): Earliest timestamp, in seconds since 1 January 2000 
- `min_issuer_event_id` (numeric): Minimum issuer event identifier 
- `number_of_schedules` (numeric): 1 is the current calendar, 2 the current and the next one 
- `schedule_type` (numeric): 0 is the Linky tariff calendar 

### Get day profile (composite)
Requests the profile of one day. The answer is published in day_profile_data..
Can be set by publishing to `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"get_day_profile": {"day_id": VALUE}}`
- `day_id` (numeric): Day identifier, obtained through get_schedule 

### Get schedule cancellation (enum)
Requests the last schedule cancellation.
Value will **not** be published in the state.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"get_schedule_cancellation": "VALUE"}`.
The possible values are: `send`.

### Get last message (enum)
Requests the last message broadcast by the distributor.
Value will **not** be published in the state.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"get_last_message": "VALUE"}`.
The possible values are: `send`.

### Confirm message (composite)
Acknowledges a displayed message.
Can be set by publishing to `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"confirm_message": {"message_id": VALUE, "confirmation_time": VALUE}}`
- `message_id` (numeric): Identifier of the message to confirm 
- `confirmation_time` (numeric): Confirmation timestamp, in seconds since 1 January 2000 

### Profile data (text)
Last answer to get_profile.
Value can be found in the published state on the `profile_data` property.
It's not possible to read (`/get`) or write (`/set`) this value.

### Snapshot data (text)
Last snapshot received.
Value can be found in the published state on the `snapshot_data` property.
It's not possible to read (`/get`) or write (`/set`) this value.

### Sampled data (text)
Last samples received.
Value can be found in the published state on the `sampled_data` property.
It's not possible to read (`/get`) or write (`/set`) this value.

### Schedule data (text)
Last tariff calendar received.
Value can be found in the published state on the `schedule_data` property.
It's not possible to read (`/get`) or write (`/set`) this value.

### Day profile data (text)
Last day profile received.
Value can be found in the published state on the `day_profile_data` property.
It's not possible to read (`/get`) or write (`/set`) this value.

### Schedule cancellation (text)
Last schedule cancellation received.
Value can be found in the published state on the `schedule_cancellation` property.
It's not possible to read (`/get`) or write (`/set`) this value.

### Message data (text)
Last message received from the distributor.
Value can be found in the published state on the `message_data` property.
It's not possible to read (`/get`) or write (`/set`) this value.

