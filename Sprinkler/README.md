# Sprinkler
To provide the plants on my balcony with water, I've set up a 40L water tank with a pump controlled by ESPHome.

## ESP32 Relay X4 Modbus V1.3
![](ESP32 Relay X4 Modbus V1.3.png)
- ESP32
- 4 Relay outputs
- 4 Digital inputs
- RS485
- 7-24V DC power in

### Relays
1. GPIO23
2. GPIO05
3. GPIO04
4. GPIO13

### Digital Inputs
1. GPIO25
2. GPIO26
3. GPIO27
4. GPIO33

### RS485
- RX: GPIO18
- TX: GPIO19
- DE: GPIO32

### Available GPIOs
- Rx: GPIO16
- Tx: GPIO17
- G22: GPIO22
- G21: GPIO21
- G14: GPIO14
- G12: GPIO12

## Water level sensor
Due to the lack of a water connection on my balcony, I have a 40L water tank.
To monitor the water level, a water level sensor is placed in the tubing.
This sensor works by measuring the water pressure, relative to the ambient air pressure.
The sensor runs on +24V and communicates over Modbus.
The cable also has an air tube inside, which is used to measure the ambient air pressure.

40mm PVC pipe is used to connect the water tank to the pump, and the water level sensor is placed in this pipe to not have to remove the sensor when filling the water tank(s).
