import * as Location from "expo-location";
import { useState, useEffect } from "react";

export function useLocation() {
  const [coords, setCoords] = useState(null);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    (async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();

      if (status !== "granted") {
        setErrorMsg("Permissão negada");
        return;
      }

      const location = await Location.getCurrentPositionAsync({});
      setCoords(location.coords);
    })();
  }, []);

  return { coords, errorMsg };
}
