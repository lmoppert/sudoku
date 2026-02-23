import { useBoardState } from "./useBoardState";

const { currentMode, setValue, setEdge, setHints } = useBoardState();

export function useValueHandler() {
  function handleCellInput(value) {
    if (currentMode.value === "solution") {
      setValue(value); // Wert in ausgewählten Zellen setzen
    } else if (currentMode.value === "edge") {
      setEdge(value); // Ecken in ausgewählten Zellen setzen
    } else if (currentMode.value === "hints") {
      setHints(value); // Kandidaten in ausgewählten Zellen setzen
    }
  }
  return { handleCellInput };
}
