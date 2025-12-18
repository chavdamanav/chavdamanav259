import { useEffect, useRef } from "react";

export const useKeyboardControls = () => {
  const input = useRef({
    pitchUp: false,
    pitchDown: false,
    rollLeft: false,
    rollRight: false,
    yawLeft: false,
    yawRight: false,
    throttleUp: false,
    throttleDown: false,
    cameraToggle: false,
  });

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.code) {
        case "ArrowDown": input.current.pitchUp = true; break;
        case "ArrowUp": input.current.pitchDown = true; break;
        case "ArrowLeft": input.current.rollLeft = true; break;
        case "ArrowRight": input.current.rollRight = true; break;
        case "KeyQ": input.current.yawLeft = true; break;
        case "KeyE": input.current.yawRight = true; break;
        case "ShiftLeft": input.current.throttleUp = true; break;
        case "ControlLeft": input.current.throttleDown = true; break;
        case "KeyC": input.current.cameraToggle = true; break;
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      switch (e.code) {
        case "ArrowDown": input.current.pitchUp = false; break;
        case "ArrowUp": input.current.pitchDown = false; break;
        case "ArrowLeft": input.current.rollLeft = false; break;
        case "ArrowRight": input.current.rollRight = false; break;
        case "KeyQ": input.current.yawLeft = false; break;
        case "KeyE": input.current.yawRight = false; break;
        case "ShiftLeft": input.current.throttleUp = false; break;
        case "ControlLeft": input.current.throttleDown = false; break;
        case "KeyC": input.current.cameraToggle = false; break;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, []);

  return input;
};
