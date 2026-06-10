import { useState } from "react";
import "./App.css";
import { mockDevices, isThermostat, isLight } from "./types/iot";
import type { SmartDevice } from "./types/iot";

export default function App() {
  const [devices] = useState<SmartDevice[]>(mockDevices);
  const [selectedDevice, setSelectedDevice] = useState<SmartDevice | null>(
    null,
  );

  return (
    <div className="mx-auto max-w-[600px] p-8 font-sans">
      <header className="mb-6 border-b-2 border-gray-200 pb-6">
        <h1 className="m-0 text-3xl font-bold text-gray-900">
          IoT Smart Automation Hub
        </h1>
        <p className="mt-1 text-gray-500">Connected Network Status</p>
      </header>

      <main>
        <h2 className="mb-4 text-FAtext text-xl font-semibold text-gray-700">
          System Devices
        </h2>

        <div className="grid grid-cols-2 gap-4 mb-8 items-stretch">
          {devices.map((device) => {
            const isSelected = selectedDevice?.id === device.id;
            return (
              <div
                key={device.id}
                onClick={() => setSelectedDevice(device)}
                className={`p-4 rounded-xl cursor-pointer shadow-sm transition-all flex flex-col justify-between ${
                  isSelected
                    ? "border-2 border-blue-500"
                    : "border border-gray-200"
                } ${device.isOnline ? "bg-white" : "bg-gray-100 opacity-75"}`}
              >
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-gray-400">
                      {device.roomName}
                    </span>
                    <span
                      className={`text-xs font-medium ${device.isOnline ? "text-emerald-500" : "text-gray-400"}`}
                    >
                      ● {device.isOnline ? "Online" : "Offline"}
                    </span>
                  </div>
                  <strong className="block text-gray-950 text-base font-bold">
                    {device.deviceName}
                  </strong>
                </div>
                <span className="mt-3 block text-xs text-gray-500 font-medium">
                  Type: {device.deviceType}
                </span>
              </div>
            );
          })}
        </div>
      </main>

      <footer className="mt-8">
        {selectedDevice ? (
          <div className="bg-gray-800 text-white p-6 rounded-2xl shadow-md">
            <h3 className="mt-0 mb-4 pb-2 border-b border-gray-700 text-lg font-semibold tracking-wide text-gray-100">
              Control Panel: {selectedDevice.deviceName}
            </h3>

            {isThermostat(selectedDevice) && (
              <div className="space-y-2">
                <p className="text-sm text-gray-300">
                  Target Ambient Temperature:{" "}
                  <strong className="text-amber-500 text-lg font-bold">
                    {selectedDevice.targetTemperature}°F
                  </strong>
                </p>
                <p className="text-sm text-gray-400">
                  Current Room Temperature: {selectedDevice.currentTemperature}
                  °F
                </p>
                <div className="flex gap-2 mt-4">
                  <button className="px-4 py-2 bg-gray-700 hover:bg-gray-600 active:bg-gray-500 text-white font-medium text-sm rounded-lg transition-colors cursor-pointer">
                    Raise Temp (+)
                  </button>
                  <button className="px-4 py-2 bg-gray-700 hover:bg-gray-600 active:bg-gray-500 text-white font-medium text-sm rounded-lg transition-colors cursor-pointer">
                    Lower Temp (-)
                  </button>
                </div>
              </div>
            )}

            {isLight(selectedDevice) && (
              <div className="space-y-3">
                <p className="text-sm text-gray-300">
                  Dimmer Value:{" "}
                  <strong className="text-emerald-400 text-lg font-bold">
                    {selectedDevice.brightness}%
                  </strong>
                </p>
                <div className="flex items-center gap-3 text-sm text-gray-300">
                  <span>Color Output:</span>
                  <div
                    style={{ backgroundColor: selectedDevice.colorHex }}
                    className="w-6 height w-6 h-6 rounded-full border border-white shadow-inner"
                  />
                </div>
              </div>
            )}

            {selectedDevice.deviceType === "CAMERA" && (
              <div className="space-y-2 text-sm">
                <p className="text-gray-300">
                  Feed Status:{" "}
                  <span
                    className={`font-semibold ${selectedDevice.isRecording ? "text-red-400" : "text-gray-400"}`}
                  >
                    {selectedDevice.isRecording
                      ? "🔴 RECORDING LIVE"
                      : "⚪ STANDBY"}
                  </span>
                </p>
                <p
                  className={`font-medium ${selectedDevice.motionDetected ? "text-red-400" : "text-emerald-400"}`}
                >
                  {selectedDevice.motionDetected
                    ? "⚠️ WARNING: Motion Detected"
                    : "✓ Perimeter Secure"}
                </p>
              </div>
            )}
          </div>
        ) : (
          <div className="text-center p-8 border-2 border-dashed border-gray-300 rounded-xl text-gray-400 font-medium bg-gray-50/50">
            Select an active hardware device card from above to adjust settings.
          </div>
        )}
      </footer>
    </div>
  );
}
