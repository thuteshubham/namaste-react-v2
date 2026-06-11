import { useState, useEffect } from "react";
export const useOnlineStatus = () => {
    const [isOnline, setIsOnline ] =  useState(true);

    useEffect(()=>{
        window.addEventListener("offline", () => {
         setIsOnline(false);
         console.log("Network status changed: Lost Connection!");
});
    })

    return isOnline;
}
