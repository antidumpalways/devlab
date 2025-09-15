"use client"

import { useState, useEffect } from "react"
import { Slider } from "@/components/ui/slider"
import { Button } from "@/components/ui/button"
import { Play, Pause, SkipBack, SkipForward, RotateCcw } from "lucide-react"
import { Badge } from "@/components/ui/badge"

interface TimelineState {
  currentBlock: number
  minBlock: number
  maxBlock: number
  isPlaying: boolean
  playbackSpeed: number
}

export function TimelineSlider() {
  const [timeline, setTimeline] = useState<TimelineState>({
    currentBlock: 1000000,
    minBlock: 999000,
    maxBlock: 1001000,
    isPlaying: false,
    playbackSpeed: 1,
  })

  const [blockInfo, setBlockInfo] = useState({
    timestamp: new Date(),
    transactions: 0,
    gasUsed: 0,
    difficulty: 0,
  })

  useEffect(() => {
    // Generate block info based on current block
    const generateBlockInfo = (blockNumber: number) => {
      const baseTime = new Date("2024-01-01")
      const blockTime = new Date(baseTime.getTime() + (blockNumber - timeline.minBlock) * 2000) // 2 seconds per block

      setBlockInfo({
        timestamp: blockTime,
        transactions: Math.floor(50 + Math.random() * 200),
        gasUsed: Math.floor(8000000 + Math.random() * 4000000),
        difficulty: Math.floor(1000000 + Math.random() * 500000),
      })
    }

    generateBlockInfo(timeline.currentBlock)
  }, [timeline.currentBlock, timeline.minBlock])

  useEffect(() => {
    let interval: NodeJS.Timeout

    if (timeline.isPlaying) {
      interval = setInterval(() => {
        setTimeline((prev) => {
          const nextBlock = prev.currentBlock + 1
          if (nextBlock > prev.maxBlock) {
            return { ...prev, isPlaying: false }
          }
          return { ...prev, currentBlock: nextBlock }
        })
      }, 1000 / timeline.playbackSpeed)
    }

    return () => {
      if (interval) clearInterval(interval)
    }
  }, [timeline.isPlaying, timeline.playbackSpeed])

  const handleSliderChange = (value: number[]) => {
    setTimeline((prev) => ({ ...prev, currentBlock: value[0], isPlaying: false }))
  }

  const togglePlayback = () => {
    setTimeline((prev) => ({ ...prev, isPlaying: !prev.isPlaying }))
  }

  const skipToStart = () => {
    setTimeline((prev) => ({ ...prev, currentBlock: prev.minBlock, isPlaying: false }))
  }

  const skipToEnd = () => {
    setTimeline((prev) => ({ ...prev, currentBlock: prev.maxBlock, isPlaying: false }))
  }

  const resetTimeline = () => {
    setTimeline((prev) => ({ ...prev, currentBlock: prev.maxBlock, isPlaying: false }))
  }

  const changeSpeed = (speed: number) => {
    setTimeline((prev) => ({ ...prev, playbackSpeed: speed }))
  }

  const progress = ((timeline.currentBlock - timeline.minBlock) / (timeline.maxBlock - timeline.minBlock)) * 100

  return (
    <div className="space-y-6">
      {/* Block Info Header */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="text-center">
          <p className="text-sm text-gray-400">Current Block</p>
          <p className="text-2xl font-mono font-bold text-teal-300">{timeline.currentBlock.toLocaleString()}</p>
        </div>
        <div className="text-center">
          <p className="text-sm text-gray-400">Timestamp</p>
          <p className="text-lg font-mono text-blue-300">{blockInfo.timestamp.toLocaleTimeString()}</p>
        </div>
        <div className="text-center">
          <p className="text-sm text-gray-400">Transactions</p>
          <p className="text-lg font-mono text-purple-300">{blockInfo.transactions}</p>
        </div>
        <div className="text-center">
          <p className="text-sm text-gray-400">Gas Used</p>
          <p className="text-lg font-mono text-orange-300">{(blockInfo.gasUsed / 1000000).toFixed(1)}M</p>
        </div>
      </div>

      {/* Timeline Slider */}
      <div className="space-y-4">
        <div className="relative">
          <Slider
            value={[timeline.currentBlock]}
            onValueChange={handleSliderChange}
            min={timeline.minBlock}
            max={timeline.maxBlock}
            step={1}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-gray-500 mt-2">
            <span>Block {timeline.minBlock.toLocaleString()}</span>
            <span>{progress.toFixed(1)}% complete</span>
            <span>Block {timeline.maxBlock.toLocaleString()}</span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-slate-800 rounded-full h-2">
          <div
            className="bg-gradient-to-r from-teal-500 to-blue-500 h-2 rounded-full transition-all duration-300 glow-teal"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Playback Controls */}
      <div className="flex items-center justify-center space-x-4">
        <Button
          onClick={skipToStart}
          variant="outline"
          size="sm"
          className="border-teal-400/30 text-teal-300 bg-transparent"
        >
          <SkipBack className="h-4 w-4" />
        </Button>

        <Button
          onClick={togglePlayback}
          className="px-6 py-2 bg-gradient-to-r from-teal-500 to-blue-500 hover:from-teal-400 hover:to-blue-400"
        >
          {timeline.isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          <span className="ml-2">{timeline.isPlaying ? "Pause" : "Play"}</span>
        </Button>

        <Button
          onClick={skipToEnd}
          variant="outline"
          size="sm"
          className="border-teal-400/30 text-teal-300 bg-transparent"
        >
          <SkipForward className="h-4 w-4" />
        </Button>

        <Button
          onClick={resetTimeline}
          variant="outline"
          size="sm"
          className="border-gray-400/30 text-gray-300 bg-transparent"
        >
          <RotateCcw className="h-4 w-4" />
        </Button>
      </div>

      {/* Playback Speed Controls */}
      <div className="flex items-center justify-center space-x-2">
        <span className="text-sm text-gray-400">Speed:</span>
        {[0.5, 1, 2, 4].map((speed) => (
          <Badge
            key={speed}
            onClick={() => changeSpeed(speed)}
            className={`cursor-pointer transition-all ${
              timeline.playbackSpeed === speed
                ? "bg-teal-500/30 text-teal-300 border-teal-400/50"
                : "bg-slate-700/50 text-gray-400 border-slate-600/50 hover:bg-slate-600/50"
            }`}
          >
            {speed}x
          </Badge>
        ))}
      </div>

      {/* Status Indicator */}
      <div className="flex items-center justify-center space-x-2">
        <div className={`w-2 h-2 rounded-full ${timeline.isPlaying ? "bg-green-400 animate-pulse" : "bg-gray-400"}`} />
        <span className="text-sm text-gray-400">
          {timeline.isPlaying ? `Playing at ${timeline.playbackSpeed}x speed` : "Paused"}
        </span>
      </div>
    </div>
  )
}
