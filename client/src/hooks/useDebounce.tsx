import React, { useEffect, useState } from "react";

export default function useDebounce(value:any, delay:any) {
  const [debounceSearch, setDebounceSearch] = useState(value);
 useEffect(()=>{
  const timer = setTimeout(() => {
    setDebounceSearch(value)
    return ()=>{
      clearTimeout(timer)
    }
  }, delay);
 },[value,delay])
  return debounceSearch;
}
