import { useLoaderData } from "react-router";
import type { SerializedSession } from "../services/Session.server";

export async function loader() {
  const { listSessions } = await import("../services/Session.server");
  const sessions = await listSessions();
  return sessions;
}

export default function AdditionalPage() {
  const sessions = useLoaderData() as SerializedSession[];

  if (!sessions) {
    return <p>Cargando sesiones...</p>;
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
