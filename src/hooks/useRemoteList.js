import { useEffect, useState } from "react";
import AOS from "aos";

export function useRemoteList(path, fallback) {
  const [items, setItems] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    fetch(path, { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error("Request failed"))))
      .then((data) => setItems(Array.isArray(data) ? data : fallback))
      .catch((error) => {
        if (error.name !== "AbortError") setItems(fallback);
      });
    return () => controller.abort();
  }, [path, fallback]);

  useEffect(() => {
    if (items) AOS.refreshHard();
  }, [items]);

  return items;
}
