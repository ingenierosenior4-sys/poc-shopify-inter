import { useEffect, useState } from "react";
import { SessionService, SerializedSession } from "../services/session-service.server";

export default function AdditionalPage() {
  const [sessions, setSessions] = useState<SerializedSession[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Obtener sesiones al montar componente
  useEffect(() => {
    const load = async () => {
      try {
        const data = await SessionService.listSessions();
        setSessions(data);
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      } catch (err: any) {
        setError("Error al cargar sesiones");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  if (loading) {
    return <p>Cargando sesiones...</p>;
  }

  if (error) {
    return <p style={{ color: "red" }}>{error}</p>;
  }

  return (
    <s-section padding="none">
      <s-table>
        <s-table-header-row>
          <s-table-header>ID</s-table-header>
          <s-table-header>Shop</s-table-header>
          <s-table-header>User ID</s-table-header>
          <s-table-header>Expires</s-table-header>
          <s-table-header>Scope</s-table-header>
        </s-table-header-row>

        <s-table-body>
          {sessions.map((session) => (
            <s-table-row key={session.id}>
              <s-table-cell>{session.id}</s-table-cell>
              <s-table-cell>{session.shop}</s-table-cell>
              <s-table-cell>{session.userId ?? "—"}</s-table-cell>
              <s-table-cell>{session.expires ?? "—"}</s-table-cell>
              <s-table-cell>{session.scope ?? "—"}</s-table-cell>
            </s-table-row>
          ))}
        </s-table-body>
      </s-table>
    </s-section>
  );
}
