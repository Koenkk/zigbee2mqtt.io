---
title: "Aqara DSKDJ11LM control via MQTT"
description: "Integrate your Aqara DSKDJ11LM via Zigbee2MQTT with whatever smart home infrastructure you are using without the vendor's bridge or gateway."
addedAt: 2026-12-12T02:00:00Z
pageClass: device-page
---

# Aqara DSKDJ11LM

<!-- Notes BEGIN: You can edit here. Add "## Notes" headline if not already present. -->
## Notes

### Pairing
Press and hold the reset button on the motor for about 5 seconds, until the indicator flashes, then release. Permit joining in Zigbee2MQTT before the reset. The Bluetooth remote is paired separately and is not affected by joining a Zigbee network.

### Two sides
The motor drives the left and right panels on their own. There is no combined control, because the two sides can have different travel. In Home Assistant, add a cover group helper with the left and right covers.

100 on a position slider is fully open. 0 is fully closed.

### Calibration
Use this when the window is not in the middle of the wall and the panels should meet at the middle of the window.

1. On that side's calibration control, choose Reset.
2. Move the panel to its outer end of the track. That is fully open. Choose Set fully open.
3. Move the panel until its edge is at the middle of the window. That is fully closed. Choose Set fully closed.

In Home Assistant, Reset keeps Open and Close enabled until both ends are saved. Home Assistant otherwise disables Open at 100% and Close at 0%, which blocks calibration while the position is still unknown. Zigbee2MQTT does not disable those buttons.

### Reverse right
Turn on Reverse right when Open on the right panel moves it toward closed. The setting stays on that motor if Swap sides later renames it.

With Reverse right on, Set fully open and Set fully closed write the opposite values. The motor's own open direction is backwards, so the window has to be stored as its closed end. Reset that side before setting the ends again. Otherwise the motor treats the window as fully open, refuses Open, and runs Close past the window.
<!-- Notes END: Do not edit below this line -->
