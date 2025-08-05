# Central Air Exhaust

Central air exhaust is driven by an [ORCON Compact-10P](https://orcon.nl/product/compact-10p/). Inside, there is a control board generating a 0-10V signal to control the speed of the fan.  
This control board is replaced by a [Shelly Dimmer 0/1-10V PM Gen3](https://kb.shelly.cloud/knowledge-base/shelly-dimmer-0-1-10v-pm-gen3).

![Image of the inside of the fan with the new controller](central_air_exhaust.jpg)

## Wiring
The motor in the unit has 2 cables, one for 230V and one for the control signal.
### Power cable
The power cable has a [3-pin JST-NV](https://www.lcsc.com/product-detail/C160285.html) connector with a 5mm pitch.  
Enlarge the holes in a 0.1" perf board slightly to fit it.
### Control cable
The control cable has a [4-pin JST-PH](https://www.lcsc.com/product-detail/C131334.html) connector with a 2mm pitch.  
I just cut off the outer 2 pins to fit it into a 0.1" perf board, as the outer two pins are not needed.

| Pin | Color  | Function    |
|-----|--------|-------------|
| 1   | White  | Tacho       |
| 2   | Yellow | Input 0-10V |
| 3   | Blue   | GND         |
| 4   | Red    | +10V        |
