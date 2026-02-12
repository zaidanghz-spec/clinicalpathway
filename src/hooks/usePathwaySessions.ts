import { useEffect, useState } from "react";
import { supabase } from "../lib/client";

const API_URL =
  "https://vpewcjrdiiddawjlmwas.supabase.co/functions/v1/server";

export type PathwaySession = {
  id: string;
  diseaseName: string;
  status: "completed" | "in_progress";
  startedAt: string;
};

export function usePathwaySessions() {
  const [sessions, setSessions] = useState<PathwaySession[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchSessions = async () => {
    try {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (!session) return;

      const res = await fetch(`${API_URL}/sessions`, {
        headers: {
          Authorization: `Bearer ${session.access_token}`,
        },
      });

      if (!res.ok) {
        console.error("❌ Failed fetch sessions");
        return;
      }

      const data = await res.json();
      setSessions(data.sessions || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSessions();
  }, []);

  return { sessions, loading, refetch: fetchSessions };
}
