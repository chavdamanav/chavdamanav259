import { createContext, useContext, useRef, useState, useCallback } from "react";

type GameState = {
  fuel: number;
  altitude: number;
  speed: number;
  heading: number;
  pitch: number;
  roll: number;
  isGameOver: boolean;
  score: number;
};

// Mutable ref for high-frequency updates
export const flightDataRef = {
  current: {
    fuel: 100,
    altitude: 0,
    speed: 0,
    heading: 0,
    pitch: 0,
    roll: 0,
    position: [0, 10, 0] as [number, number, number],
    crashed: false
  }
};

export const resetFlightData = () => {
  flightDataRef.current = {
    fuel: 100,
    altitude: 10,
    speed: 0,
    heading: 0,
    pitch: 0,
    roll: 0,
    position: [0, 10, 0],
    crashed: false
  };
};
