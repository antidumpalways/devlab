"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Slider } from "@/components/ui/slider"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Play, Square, AlertTriangle, Settings } from "lucide-react"

interface ChaosConfig {
  testType: "transaction_flood" | "error_injection" | "network_partition" | "resource_exhaustion"
  intensity: number
  duration: number
  targetContracts: string[]
}

interface ChaosState {
  isRunning: boolean
  timeRemaining: number
  currentTest: string
  testsRun: number
  errorsGenerated: number
}

export function ChaosController() {
  const [config, setConfig] = useState<ChaosConfig>({
    testType: "transaction_flood",
    intensity: 50,
    duration: 60,
    targetContracts: [],
  })

  const [chaosState, setChaosState] = useState<ChaosState>({
    isRunning: false,
    timeRemaining: 0,
    currentTest: "",
    testsRun: 0,
    errorsGenerated: 0,
  })

  useEffect(() => {
    let interval: NodeJS.Timeout

    if (chaosState.isRunning && chaosState.timeRemaining > 0) {
      interval = setInterval(() => {
        setChaosState((prev) => ({
          ...prev,
          timeRemaining: prev.timeRemaining - 1,
          errorsGenerated: prev.errorsGenerated + Math.floor(Math.random() * 5),
        }))
      }, 1000)
    } else if (chaosState.isRunning && chaosState.timeRemaining <= 0) {
      setChaosState((prev) => ({
        ...prev,
        isRunning: false,
        currentTest: "",
        testsRun: prev.testsRun + 1,
      }))
    }

    return () => {
      if (interval) clearInterval(interval)
    }
  }, [chaosState.isRunning, chaosState.timeRemaining])

  const startChaosTest = () => {
    setChaosState({
      isRunning: true,
      timeRemaining: config.duration,
      currentTest: config.testType.replace("_", " ").toUpperCase(),
      testsRun: chaosState.testsRun,
      errorsGenerated: 0,
    })
  }

  const stopChaosTest = () => {
    setChaosState((prev) => ({
      ...prev,
      isRunning: false,
      timeRemaining: 0,
      currentTest: "",
    }))
  }

  const getTestTypeColor = (testType: string) => {
    const colors: Record<string, string> = {
      transaction_flood: "bg-red-500/20 text-red-300 border-red-400/30",
      error_injection: "bg-orange-500/20 text-orange-300 border-orange-400/30",
      network_partition: "bg-purple-500/20 text-purple-300 border-purple-400/30",
      resource_exhaustion: "bg-yellow-500/20 text-yellow-300 border-yellow-400/30",
    }
    return colors[testType] || "bg-gray-500/20 text-gray-300 border-gray-400/30"
  }

  const getIntensityColor = (intensity: number) => {
    if (intensity < 30) return "text-green-300"
    if (intensity < 70) return "text-yellow-300"
    return "text-red-300"
  }

  return (
    <div className="space-y-6">
      {/* Test Configuration */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-slate-800/30 border-slate-700/50">
          <CardHeader>
            <CardTitle className="text-red-300 flex items-center space-x-2">
              <Settings className="h-5 w-5" />
              <span>Test Configuration</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Test Type</label>
              <Select
                value={config.testType}
                onValueChange={(value: ChaosConfig["testType"]) => setConfig((prev) => ({ ...prev, testType: value }))}
              >
                <SelectTrigger className="bg-slate-800/50 border-slate-600 text-gray-300">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-slate-800 border-slate-600">
                  <SelectItem value="transaction_flood">Transaction Flood</SelectItem>
                  <SelectItem value="error_injection">Error Injection</SelectItem>
                  <SelectItem value="network_partition">Network Partition</SelectItem>
                  <SelectItem value="resource_exhaustion">Resource Exhaustion</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Intensity:{" "}
                <span className={`font-mono ${getIntensityColor(config.intensity)}`}>{config.intensity}%</span>
              </label>
              <Slider
                value={[config.intensity]}
                onValueChange={(value) => setConfig((prev) => ({ ...prev, intensity: value[0] }))}
                min={10}
                max={100}
                step={10}
                className="w-full"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Duration: <span className="font-mono text-blue-300">{config.duration}s</span>
              </label>
              <Slider
                value={[config.duration]}
                onValueChange={(value) => setConfig((prev) => ({ ...prev, duration: value[0] }))}
                min={30}
                max={300}
                step={30}
                className="w-full"
              />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-slate-800/30 border-slate-700/50">
          <CardHeader>
            <CardTitle className="text-orange-300 flex items-center space-x-2">
              <AlertTriangle className="h-5 w-5" />
              <span>Current Status</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-400">Status</p>
                <Badge
                  className={
                    chaosState.isRunning
                      ? "bg-red-500/20 text-red-300 border-red-400/30"
                      : "bg-gray-500/20 text-gray-300 border-gray-400/30"
                  }
                >
                  {chaosState.isRunning ? "RUNNING" : "IDLE"}
                </Badge>
              </div>
              <div>
                <p className="text-sm text-gray-400">Time Remaining</p>
                <p className="text-lg font-mono text-red-300">
                  {chaosState.isRunning ? `${chaosState.timeRemaining}s` : "--"}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-400">Tests Run</p>
                <p className="text-lg font-mono text-blue-300">{chaosState.testsRun}</p>
              </div>
              <div>
                <p className="text-sm text-gray-400">Errors Generated</p>
                <p className="text-lg font-mono text-orange-300">{chaosState.errorsGenerated}</p>
              </div>
            </div>

            {chaosState.currentTest && (
              <div>
                <p className="text-sm text-gray-400">Current Test</p>
                <Badge className={getTestTypeColor(config.testType)}>{chaosState.currentTest}</Badge>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Control Buttons */}
      <div className="flex justify-center space-x-4">
        {!chaosState.isRunning ? (
          <Button
            onClick={startChaosTest}
            className={`px-8 py-3 text-lg font-bold bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-400 hover:to-orange-400 transition-all duration-300 ${
              chaosState.isRunning ? "" : "animate-pulse"
            }`}
            disabled={chaosState.isRunning}
          >
            <Play className="h-5 w-5 mr-2" />
            Launch Chaos Test
          </Button>
        ) : (
          <Button
            onClick={stopChaosTest}
            variant="destructive"
            className="px-8 py-3 text-lg font-bold bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600"
          >
            <Square className="h-5 w-5 mr-2" />
            Stop Test
          </Button>
        )}
      </div>

      {/* Warning Message */}
      <div className="bg-red-900/20 border border-red-500/30 rounded-lg p-4">
        <div className="flex items-start space-x-3">
          <AlertTriangle className="h-5 w-5 text-red-400 mt-0.5" />
          <div>
            <h4 className="text-red-300 font-semibold">Warning: Chaos Testing Active</h4>
            <p className="text-red-200 text-sm mt-1">
              Chaos tests intentionally introduce failures and stress to the system. Monitor system performance closely
              and be prepared to stop tests if critical issues arise.
            </p>
          </div>
        </div>
      </div>

      {/* Test Descriptions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-slate-800/20 rounded-lg p-4 border border-slate-700/30">
          <h4 className="text-red-300 font-semibold mb-2">Transaction Flood</h4>
          <p className="text-gray-400 text-sm">
            Overwhelms the network with high-volume transaction bursts to test throughput limits and congestion
            handling.
          </p>
        </div>
        <div className="bg-slate-800/20 rounded-lg p-4 border border-slate-700/30">
          <h4 className="text-orange-300 font-semibold mb-2">Error Injection</h4>
          <p className="text-gray-400 text-sm">
            Introduces random failures in smart contract calls to test error handling and recovery mechanisms.
          </p>
        </div>
        <div className="bg-slate-800/20 rounded-lg p-4 border border-slate-700/30">
          <h4 className="text-purple-300 font-semibold mb-2">Network Partition</h4>
          <p className="text-gray-400 text-sm">
            Simulates network splits and communication failures between nodes to test consensus resilience.
          </p>
        </div>
        <div className="bg-slate-800/20 rounded-lg p-4 border border-slate-700/30">
          <h4 className="text-yellow-300 font-semibold mb-2">Resource Exhaustion</h4>
          <p className="text-gray-400 text-sm">
            Consumes system resources (CPU, memory, disk) to test performance under resource constraints.
          </p>
        </div>
      </div>
    </div>
  )
}
