import React, { useEffect, useState } from "react";

export default function useDebounce(value: any, delay: any) {
  const [debounceSearch, setDebounceSearch] = useState(value);
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebounceSearch(value);
    }, delay);

    return () => {
      clearTimeout(timer);
    };
  }, [value, delay]);
  
  return debounceSearch;
}
