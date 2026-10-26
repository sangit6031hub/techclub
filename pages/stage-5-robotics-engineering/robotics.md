---
title: "Robotics foundations"
keywords: robotics, electronics, sensors, motors, microcontrollers
summary: Connect code to sensors, motors, circuits, and safe physical systems.
---

# Robotics foundations

**Status:** Hardware-aware outline. Simulation is the default when hardware is unavailable.

## Prerequisites

- Python conditions, loops, functions, and debugging
- Basic measurement units and graphs
- Adult supervision for powered circuits, batteries, and moving parts

## Learning objectives

- explain how sensors, controllers, actuators, and power systems interact;
- build a sensor-to-action loop in simulation before hardware;
- represent behavior with states and explicit safety conditions; and
- measure uncertainty, latency, and failure behavior.

## Ordered subtopics

1. Electricity, circuits, and power safety
2. Microcontrollers and GPIO
3. Digital and analog signals
4. LEDs, buttons, and serial communication
5. Distance, light, temperature, and motion sensors
6. Servos, DC motors, encoders, and motor drivers
7. [Sense-plan-act programs]({{ "/pages/stage-5-robotics-engineering/robotics-sense-plan-act.html" | relative_url }})
8. Finite-state machines and event loops
9. Feedback and proportional control
10. Simulation, logging, and emergency stops

**Planned projects:** traffic light, line follower, obstacle avoider, and sensor station.

## Completion evidence

Demonstrate a sensor-to-action loop, explain the units and uncertainty of the sensor, include an emergency stop or safe shutdown, and show behavior in at least one unexpected condition.

## Best practices

- Disconnect power before changing wiring.
- Test one component and one sensor at a time.
- Keep units and coordinate directions explicit.
- Simulate and limit speed before testing moving hardware.
- Make stop behavior safe when a sensor is missing or contradictory.

## References

- [Arduino documentation](https://docs.arduino.cc/)
- [Raspberry Pi documentation](https://www.raspberrypi.com/documentation/)
- [ROS 2 documentation](https://docs.ros.org/en/jazzy/index.html)
