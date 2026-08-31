'use client';

import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from 'react';

const DISCORD_ID = '1522980061173645313';

export interface SpotifyData {
  song: string;
  artist: string;
  album_art_url: string;
  timestamps: { start: number; end: number };
}

export interface LanyardData {
  discord_user: {
    id: string;
    username: string;
    global_name: string;
    avatar: string;
  };
  discord_status: 'online' | 'idle' | 'dnd' | 'offline';
  listening_to_spotify: boolean;
  spotify: SpotifyData | null;
  activities: Array<{ type: number; name: string; details?: string }>;
}

const LanyardContext = createContext<LanyardData | null>(null);

export function LanyardProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<LanyardData | null>(null);

  useEffect(() => {
    let ws: WebSocket;
    let reconnectTimeout: ReturnType<typeof setTimeout>;

    function connect() {
      ws = new WebSocket('wss://api.lanyard.rest/socket');

      ws.onmessage = (event) => {
        const msg = JSON.parse(event.data);

        if (msg.op === 1) {
          setInterval(
            () => ws.send(JSON.stringify({ op: 3 })),
            msg.d.heartbeat_interval,
          );
          ws.send(
            JSON.stringify({ op: 2, d: { subscribe_to_id: DISCORD_ID } }),
          );
        }

        if (
          msg.op === 0 &&
          (msg.t === 'INIT_STATE' || msg.t === 'PRESENCE_UPDATE')
        ) {
          setData(msg.d);
        }
      };

      ws.onclose = () => {
        reconnectTimeout = setTimeout(connect, 5000);
      };
    }

    connect();

    return () => {
      ws?.close();
      clearTimeout(reconnectTimeout);
    };
  }, []);

  return (
    <LanyardContext.Provider value={data}>{children}</LanyardContext.Provider>
  );
}

export function useLanyard() {
  return useContext(LanyardContext);
}
