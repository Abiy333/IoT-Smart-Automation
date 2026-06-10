interface BaseDevice {
  id: string;
  roomName: string;
  deviceName: string;
  isOnline: boolean;
}

export interface SmartThermostat extends BaseDevice {
  deviceType: "THERMOSTAT";
  currentTemperature: number;
  targetTemperature: number;
}

export interface SmartSecurityCamera extends BaseDevice {
  deviceType: "CAMERA";
  isRecording: boolean;
  motionDetected: boolean;
}

export interface SmartLight extends BaseDevice {
  deviceType: "LIGHT";
  brightness: number;
  colorHex: string;
}

export type SmartDevice = SmartThermostat | SmartSecurityCamera | SmartLight;

export function isThermostat(device: SmartDevice): device is SmartThermostat {
  return device.deviceType === "THERMOSTAT";
}
export function isLight(device: SmartDevice): device is SmartLight {
  return device.deviceType === "LIGHT";
}

export const mockDevices: SmartDevice[] = [
  {
    id: "dev-001",
    roomName: "Living Room",
    deviceName: "Nest Thermostat E",
    isOnline: true,
    deviceType: "THERMOSTAT",
    currentTemperature: 72,
    targetTemperature: 74,
  },
  {
    id: "dev-002",
    roomName: "Front Porch",
    deviceName: "Ring Floodlight Cam",
    isOnline: true,
    deviceType: "CAMERA",
    isRecording: true,
    motionDetected: false,
  },
  {
    id: "dev-003",
    roomName: "Master Bedroom",
    deviceName: "Hue Smart Bulb",
    isOnline: true,
    deviceType: "LIGHT",
    brightness: 80,
    colorHex: "#FFD700",
  },
  {
    id: "dev-004",
    roomName: "Kitchen",
    deviceName: "Ceiling Downlight",
    isOnline: false,
    deviceType: "LIGHT",
    brightness: 0,
    colorHex: "#FFFFFF",
  },
];
