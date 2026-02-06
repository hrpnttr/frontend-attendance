import { useEffect, useState } from "react";
import axios from "axios";

import { api } from "../api/axios";
import AdminLayout from "../components/AdminLayout";

import "../styles/ui.css";

type AttendanceRow = {
  id: number;
  employee_id: number;
  checkin_time: string;
  checkout_time: string | null;

  checkin_photo_url: string | null;
  checkout_photo_url: string | null;

  note: string | null;

  employee?: {
    id: number;
    full_name: string;
    employee_code: string;
    department: string;
    position: string;
  };
};

export default function HrdAttendancePage() {
  const [rows, setRows] = useState<AttendanceRow[]>([]);
  // const [date, setDate] = useState("");
  // const [employeeId, setEmployeeId] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function load(params?: { date?: string; employeeId?: string }) {
    try {
      setLoading(true);
      setError("");

      const res = await api.get<AttendanceRow[]>("/attendance", { params });
      setRows(res.data);
    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        setError(
          (err.response?.data as { message?: string })?.message ??
            "Failed to load attendance list",
        );
      } else {
        setError("Failed to load attendance list");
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
    <AdminLayout title="Attendance Monitoring">
      <div style={{ display: "grid", gap: 14 }}>
        <div>
          <h2 className="title" style={{ marginBottom: 6 }}>
            HRD Monitoring Attendance
          </h2>
          <p className="subtitle" style={{ marginTop: 0 }}>
            View employee check-in and checkout attendance
          </p>
        </div>

        {/* <div className="row" style={{ flexWrap: "wrap" }}>
          <input
            className="input"
            placeholder="Date (YYYY-MM-DD)"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            style={{ maxWidth: 220 }}
          />

          <input
            className="input"
            placeholder="Employee ID (optional)"
            value={employeeId}
            onChange={(e) => setEmployeeId(e.target.value)}
            style={{ maxWidth: 220 }}
          />

          <button
            className="button"
            style={{ width: 140 }}
            onClick={() =>
              load({
                date: date.trim() ? date.trim() : undefined,
                employeeId: employeeId.trim() ? employeeId.trim() : undefined,
              })
            }
          >
            Filter
          </button>

          <button
            className="button secondary"
            style={{ width: 140 }}
            onClick={() => load()}
          >
            Reset
          </button>
        </div> */}

        {loading && <p className="subtitle">Loading...</p>}
        {error && <p className="error">{error}</p>}

        <div style={{ overflowX: "auto" }}>
          <table
            style={{ width: "100%", borderCollapse: "collapse", minWidth: 900 }}
          >
            <thead>
              <tr style={{ textAlign: "left", opacity: 0.9 }}>
                <th style={{ padding: 10 }}>ID</th>
                <th style={{ padding: 10 }}>Employee</th>
                <th style={{ padding: 10 }}>Check-in Time</th>
                <th style={{ padding: 10 }}>Check-in Photo</th>
                <th style={{ padding: 10 }}>Checkout Time</th>
                <th style={{ padding: 10 }}>Checkout Photo</th>
                <th style={{ padding: 10 }}>Note</th>
              </tr>
            </thead>

            <tbody>
              {rows.length === 0 ? (
                <tr>
                  <td colSpan={7} style={{ padding: 12, opacity: 0.7 }}>
                    No attendance found.
                  </td>
                </tr>
              ) : (
                rows.map((r) => (
                  <tr
                    key={r.id}
                    style={{ borderTop: "1px solid rgba(255,255,255,0.12)" }}
                  >
                    <td style={{ padding: 10 }}>{r.id}</td>

                    <td style={{ padding: 10 }}>
                      <div style={{ display: "grid", gap: 2 }}>
                        <div style={{ fontWeight: 700 }}>
                          {r.employee?.full_name ??
                            `Employee #${r.employee_id}`}
                        </div>
                        <div style={{ fontSize: 12, opacity: 0.7 }}>
                          {r.employee?.department ?? "-"} •{" "}
                          {r.employee?.position ?? "-"}
                        </div>
                      </div>
                    </td>

                    <td style={{ padding: 10 }}>
                      {new Date(r.checkin_time).toLocaleString()}
                    </td>

                    <td style={{ padding: 10 }}>
                      {r.checkin_photo_url ? (
                        <a
                          href={`http://localhost:3000${r.checkin_photo_url}`}
                          target="_blank"
                          rel="noreferrer"
                        >
                          View
                        </a>
                      ) : (
                        "-"
                      )}
                    </td>

                    <td style={{ padding: 10 }}>
                      {r.checkout_time
                        ? new Date(r.checkout_time).toLocaleString()
                        : "-"}
                    </td>

                    <td style={{ padding: 10 }}>
                      {r.checkout_photo_url ? (
                        <a
                          href={`http://localhost:3000${r.checkout_photo_url}`}
                          target="_blank"
                          rel="noreferrer"
                        >
                          View
                        </a>
                      ) : (
                        "-"
                      )}
                    </td>

                    <td style={{ padding: 10 }}>{r.note ?? "-"}</td>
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
