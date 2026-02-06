import { useEffect, useState } from "react";
import axios from "axios";

import { api } from "../api/axios";
import AdminLayout from "../components/AdminLayout";

type Row = {
  id: number;
  checkin_time: string;
  checkout_time: string | null;
  checkin_photo_url: string | null;
  checkout_photo_url: string | null;
  note: string | null;
};

export default function EmployeeHistoryPage() {
  const [rows, setRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function load() {
    try {
      setLoading(true);
      setError("");

      const res = await api.get<Row[]>("/attendance/me/history");
      setRows(res.data);
    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        setError(
          (err.response?.data as { message?: string })?.message ??
            "Failed to load history",
        );
      } else {
        setError("Failed to load history");
      }
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    (async () => {
      await load();
    })();
  }, []);

  return (
    <AdminLayout title="My Attendance History">
      <div style={{ display: "grid", gap: 14 }}>
        <h2>My Attendance History</h2>

        {loading && <p>Loading...</p>}
        {error && <p className="error">{error}</p>}

        <div
          style={{
            overflowX: "auto",
            borderRadius: 14,
            border: "1px solid rgba(255,255,255,0.12)",
          }}
        >
          <table
            style={{
              width: "100%",
              minWidth: 900,
              borderCollapse: "collapse",
              fontSize: 14,
            }}
          >
            <thead>
              <tr
                style={{
                  background: "rgba(255,255,255,0.05)",
                  textAlign: "left",
                }}
              >
                {[
                  "ID",
                  "Check-in",
                  "Check-in Photo",
                  "Checkout",
                  "Checkout Photo",
                  "Note",
                ].map((h) => (
                  <th
                    key={h}
                    style={{
                      padding: "14px 16px",
                      fontWeight: 700,
                      opacity: 0.9,
                    }}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {rows.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    style={{
                      padding: 20,
                      textAlign: "center",
                      opacity: 0.7,
                    }}
                  >
                    No attendance history.
                  </td>
                </tr>
              ) : (
                rows.map((r, i) => (
                  <tr
                    key={r.id}
                    style={{
                      background:
                        i % 2 === 0 ? "transparent" : "rgba(255,255,255,0.02)",
                      borderTop: "1px solid rgba(255,255,255,0.08)",
                      transition: "background 0.2s",
                    }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.background =
                        "rgba(122,162,255,0.08)")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.background =
                        i % 2 === 0 ? "transparent" : "rgba(255,255,255,0.02)")
                    }
                  >
                    <td style={{ padding: 16, fontWeight: 600 }}>#{r.id}</td>

                    <td style={{ padding: 16 }}>
                      {new Date(r.checkin_time).toLocaleString()}
                    </td>

                    <td style={{ padding: 16 }}>
                      {r.checkin_photo_url ? (
                        <a
                          href={`http://localhost:3000${r.checkin_photo_url}`}
                          target="_blank"
                          rel="noreferrer"
                          style={{
                            padding: "6px 12px",
                            borderRadius: 8,
                            background: "rgba(94,234,212,0.15)",
                            border: "1px solid rgba(94,234,212,0.4)",
                            fontWeight: 600,
                          }}
                        >
                          View
                        </a>
                      ) : (
                        "-"
                      )}
                    </td>

                    <td style={{ padding: 16 }}>
                      {r.checkout_time ? (
                        new Date(r.checkout_time).toLocaleString()
                      ) : (
                        <span
                          style={{
                            padding: "4px 10px",
                            borderRadius: 999,
                            background: "rgba(255,206,86,0.15)",
                            border: "1px solid rgba(255,206,86,0.4)",
                            fontSize: 12,
                          }}
                        >
                          Pending
                        </span>
                      )}
                    </td>

                    <td style={{ padding: 16 }}>
                      {r.checkout_photo_url ? (
                        <a
                          href={`http://localhost:3000${r.checkout_photo_url}`}
                          target="_blank"
                          rel="noreferrer"
                          style={{
                            padding: "6px 12px",
                            borderRadius: 8,
                            background: "rgba(122,162,255,0.15)",
                            border: "1px solid rgba(122,162,255,0.4)",
                            fontWeight: 600,
                          }}
                        >
                          View
                        </a>
                      ) : (
                        "-"
                      )}
                    </td>

                    <td style={{ padding: 16, opacity: 0.9 }}>
                      {r.note ?? "-"}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
}
