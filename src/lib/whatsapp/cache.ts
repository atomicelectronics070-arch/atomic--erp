type CacheEntry = {
    expiresAt: number;
    payload: any[];
    trashCount: number;
    messages30dCount: number;
};

const globalCache = globalThis as unknown as {
    __atomicConvsCache?: Map<string, CacheEntry>;
    __atomicConvsInFlight?: Map<string, Promise<{ payload: any[]; trashCount: number; messages30dCount: number }>>;
};

export function getConvsCacheMap() {
    if (!globalCache.__atomicConvsCache) {
        globalCache.__atomicConvsCache = new Map();
    }
    return globalCache.__atomicConvsCache;
}

export function getConvsInFlightMap() {
    if (!globalCache.__atomicConvsInFlight) {
        globalCache.__atomicConvsInFlight = new Map();
    }
    return globalCache.__atomicConvsInFlight;
}

export function invalidateConversationsCache() {
    getConvsCacheMap().clear();
}
