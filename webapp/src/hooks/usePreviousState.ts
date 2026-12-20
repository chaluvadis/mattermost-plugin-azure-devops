import { useEffect, useRef } from 'react';

function usePreviousState(value: Record<string, string>) {
    const ref = useRef<Record<string, string> | undefined>(undefined);
    useEffect(() => {
        ref.current = value;
    });
    return ref.current ?? {};
}

export default usePreviousState;
