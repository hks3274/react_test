import React, { useEffect, useState, useRef } from 'react';
import { ResponsiveContainer, LineChart, XAxis, YAxis, Tooltip, Legend, Line } from 'recharts';
import './App.css';

//데이터 포인트 타입 정의
interface DataPoint {
    time: number;
    voltage: number;
}

interface ControlConfig {
    id: string;
    label: string;
    unit: string;
    value: number;
    inputValue: string;
    min: number;
    max: number;
    step: number;
    disabled?: boolean;
    onChange: (value: number) => void;
    onInputChange: (value: string) => void;
}

export default function PowerSimulation() {
    const [voltage, setVoltage] = useState<number>(100);
    const [inputVoltage, setInputVoltage] = useState<string>('0');
    const [timeInterval, setTimeInterval] = useState<number>(1);
    const [inputTimeInterval, setInputTimeInterval] = useState<string>('1');
    const [windowSize, setWindowSize] = useState<number>(10);
    const [cyclePerSecond, setCyclePerSecond] = useState<number>(1);
    const [inputCyclePerSecond, setInputCyclePerSecond] = useState<string>('1');
    const [samplePerCycle, setSamplePerCycle] = useState<number>(10);
    const [inputSamplePerCycle, setInputSamplePerCycle] = useState<string>('10');
    const [inputWindowSize, setInputWindowSize] = useState<string>('10');
    const [data, setData] = useState<DataPoint[]>([{ time: 0, voltage: 0 }]);
    const [currentTime, setCurrentTime] = useState<number>(0);
    const [sidebarOpen, setSidebarOpen] = useState<boolean>(false);
    const intervalRef = useRef<number | null>(null);
    const voltageRef = useRef(voltage);

    useEffect(() => {
        voltageRef.current = voltage;
    }, [voltage]);

    const controls: ControlConfig[] = [
        {
            id: 'voltage',
            label: '전압',
            unit: 'V',
            value: voltage,
            inputValue: inputVoltage,
            min: -500,
            max: 500,
            step: 0.01,
            onChange: setVoltage,
            onInputChange: setInputVoltage
        },
        {
            id: 'timeInterval',
            label: '시간 간격',
            unit: 's',
            value: timeInterval,
            inputValue: inputTimeInterval,
            min: 0,
            max: 10,
            step: 0.01,
            onChange: setTimeInterval,
            onInputChange: setInputTimeInterval
        },
        {
            id: 'windowSize',
            label: '그래프 폭',
            unit: 's',
            value: windowSize,
            inputValue: inputWindowSize,
            min: 1,
            max: 20,
            step: 1,
            onChange: setWindowSize,
            onInputChange: setInputWindowSize
        }
        ,
        {
            id: 'cyclePerSecond',
            label: '초당 cycle 수',
            unit: '',
            value: cyclePerSecond,
            inputValue: inputCyclePerSecond,
            min: 1,
            max: 60,
            step: 1,
            onChange: setCyclePerSecond,
            onInputChange: setInputCyclePerSecond
        }
        ,
        {
            id: 'samplePerCycle',
            label: '사이클 당 샘플 수',
            unit: '',
            value: samplePerCycle,
            inputValue: inputSamplePerCycle,
            min: 1,
            max: 60,
            step: 1,
            onChange: setSamplePerCycle,
            onInputChange: setInputSamplePerCycle
        }
    ];

    const handleKeyDown = (config: ControlConfig) => (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            const value = Number(config.inputValue);
            if (value >= config.min && value <= config.max) {
                config.onChange(value);
            } else {
                config.onInputChange(config.value.toString());
            }
        }
    };

    useEffect(() => {
        if (intervalRef.current !== null) {
            clearInterval(intervalRef.current);
        }

        if (timeInterval > 0) {
            intervalRef.current = window.setInterval(() => {
                setCurrentTime(prevTime => {
                    const newTime = prevTime + timeInterval;
                    const sinVoltage = voltageRef.current * Math.sin(2 * Math.PI * newTime / 1);
                    setData(prevData => [...prevData, { time: newTime, voltage: sinVoltage }]);
                    return newTime;
                });
            }, timeInterval * 1000);
        }

        return () => {
            if (intervalRef.current !== null) {
                clearInterval(intervalRef.current);
            }
        };
    }, [timeInterval]);
  
  const displayData = data.filter(point => point.time >= currentTime - windowSize);
  const minTime = Math.max(0, currentTime - windowSize);
  const maxTime = Math.max(windowSize, currentTime);
  const ticks = Array.from({ length: windowSize + 1 }, (_, i) => minTime + i);

  return (
    <div className="main-container">
        <button className="sidebar-toggle" onClick={() => setSidebarOpen(!sidebarOpen)}>
            ☰
        </button>
        <div className={`input-section ${sidebarOpen ? 'open' : ''}`}>
            {controls.map(config => (
                <div key={config.id} className="input-group">
                    <p>{config.label}</p>
                    <input 
                        type="number" 
                        value={config.inputValue} 
                        onChange={(e) => config.onInputChange(e.target.value)} 
                        onKeyDown={handleKeyDown(config)} 
                        step={config.step}
                        disabled={config.disabled}
                    />
                    <p>{config.unit}</p>
                    <input 
                        type="range" 
                        min={config.min} 
                        max={config.max} 
                        value={config.value} 
                        onChange={(e) => {
                            config.onChange(Number(e.target.value));
                            config.onInputChange(e.target.value);
                        }} 
                        step={config.step}
                        disabled={config.disabled}
                    />
                </div>
            ))}
        </div>
        <div className="content-area">
            <ResponsiveContainer className="chart-container" width="100%" height="100%">
                <LineChart data={displayData}>
                    <XAxis 
                        dataKey="time" 
                        label={{ value: 'Time (s)', position: 'insideBottomRight', offset: -5 }} 
                        domain={[minTime, maxTime]}
                        ticks={ticks}
                        type="number"
                        tickFormatter={(value) => value.toFixed(2)}
                    />
                    <YAxis label={{ value: 'Voltage (V)', angle: -90, position: 'insideLeft' }} />
                    <Tooltip formatter={(value: number) => value.toFixed(2)} />
                    <Legend />
                    <Line type="monotone" dataKey="voltage" stroke="#4a90e2" strokeWidth={2} dot={true} isAnimationActive={false} />
                </LineChart>
            </ResponsiveContainer>
        </div>
    </div>
  );
}