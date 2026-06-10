# 🌐 IoT Smart Automation Hub

An interactive, production-grade frontend control panel designed to monitor and manage smart-home hardware devices across a local automation network. Built from scratch to master complex component layouts, modern layout utility systems, and strict runtime safety contracts.

---

## 🛠️ Key Engineering Features

- **Discriminated Unions:** Orchestrates explicit architectural blueprints for varying device categories (`THERMOSTAT`, `CAMERA`, `LIGHT`) preventing property cross-contamination.
- **Runtime Type Predicates:** Implements explicit type-guard functions to inspect incoming database items, unlocking context-specific hardware operations at runtime safely.
- **Dynamic UI Control Panel:** Features an interactive state architecture that completely adapts the user-facing interface, switching control forms dynamically based on whichever device is selected.
- **Tailwind Utility Design:** Leverages a utility-first styling model to build a fast, responsive CSS grid interface while keeping rendering logic cleanly isolated from structural layout rules.

---

## Architectural Deep Dive: Type Narrowing

To ensure the user interface never attempts to look up a camera recording stream on a lightbulb or a dimmer slider on a thermostat, the system uses TypeScript **Type Predicate Guards** to enforce a zero-leak data environment:

```typescript
export function isThermostat(device: SmartDevice): device is SmartThermostat {
  return device.deviceType === "THERMOSTAT";
}
```

# IoT-Smart-Automation

An interactive, production-grade frontend control panel designed to monitor and manage smart-home hardware devices across a local automation network.
