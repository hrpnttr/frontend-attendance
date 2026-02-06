import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import { api } from "../api/axios";
import { logout } from "../auth/auth";
import AdminLayout from "../components/AdminLayout";

import "../styles/ui.css";

type NextAction = "CHECKIN" | "CHECKOUT" | "DONE";

type TodayStatusResponse =
  | {
      nextAction: "CHECKIN";
    }
  | {
      nextAction: "CHECKOUT";
      attendanceId: number;
      checkinTime: string;
    };

type CheckinOrCheckoutResponse = {
  action: NextAction;
  attendance: {
    id: number;
    employee_id: number;
    checkin_time: string;
    checkout_time: string | null;
    checkin_photo_url: string | null;
    checkout_photo_url: string | null;
    note: string | null;
  };
};

export default function EmployeeCheckinPage() {
  const nav = useNavigate();

  const [photo, setPhoto] = useState<File | null>(null);
  const [note, setNote] = useState("");
  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");

  const [nextAction, setNextAction] = useState<NextAction>("CHECKIN");
  const [loadingStatus, setLoadingStatus] = useState(false);
  // const [submitting, setSubmitting] = useState(false);

  async function loadStatus() {
    try {
      setLoadingStatus(true);
      setError("");

      const res = await api.get<TodayStatusResponse>(
        "/attendance/today/status",
      );
      setNextAction(res.data.nextAction);
    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        setError(
          (err.response?.data as { message?: string })?.message ??
            "Failed to load attendance status",
        );
      } else {
        setError("Failed to load attendance status");
      }
    } finally {
      setLoadingStatus(false);
    }
  }

  async function submit() {
    setMsg("");
    setError("");

    if (!photo) {
      setError("Please upload a photo");
      return;
    }

    try {
      // setSubmitting(true);

      const fd = new FormData();
      fd.append("photo", photo);
      if (note.trim().length > 0) fd.append("note", note);

      const res = await api.post<CheckinOrCheckoutResponse>(
        "/attendance/checkin",
        fd,
        {
          headers: { "Content-Type": "multipart/form-data" },
        },
      );

      setMsg(
        res.data.action === "CHECKIN" ? "Check-in success" : "Checkout success",
      );

      // reset form
      setPhoto(null);
      setNote("");

      // refresh status so button changes automatically
      await loadStatus();
    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        setError(
          (err.response?.data as { message?: string })?.message ??
            "Submit failed",
        );
      } else {
        setError("Submit failed");
      }
    } finally {
      // setSubmitting(false);
    }
  }

  useEffect(() => {
    loadStatus();
  }, []);

  return (
    <AdminLayout title="Employee Check-in">
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          padding: "40px 16px",
        }}
      >
        <div
          style={{
            width: "100%",
            maxWidth: 640,
            display: "grid",
            gap: 14,
          }}
        >
          <div>
            <h2 className="title" style={{ marginBottom: 6 }}>
              Employee {nextAction === "CHECKIN" ? "Check-in" : "Checkout"}
            </h2>
            <p className="subtitle" style={{ marginTop: 0 }}>
              Upload your WFH photo and submit attendance
            </p>
          </div>

          <div style={{ display: "grid", gap: 12, maxWidth: 560 }}>
            <div>
              <div style={{ fontSize: 12, opacity: 0.7, marginBottom: 6 }}>
                Photo ({nextAction === "CHECKIN" ? "Check-in" : "Checkout"})
              </div>

              <input
                className="input"
                type="file"
                accept="image/*"
                onChange={(e) => setPhoto(e.target.files?.[0] ?? null)}
              />
            </div>

            <input
              className="input"
              placeholder="Note (optional)"
              value={note}
              onChange={(e) => setNote(e.target.value)}
            />

            {/* <button className="button" onClick={submit} disabled={submitting}>
            {submitting
              ? "Submitting..."
              : nextAction === "CHECKIN"
                ? "Submit Check-in"
                : "Submit Checkout"}
          </button> */}

            <button
              className="button"
              onClick={submit}
              disabled={nextAction === "DONE"}
            >
              {nextAction === "CHECKIN" && "Submit Check-in"}
              {nextAction === "CHECKOUT" && "Submit Checkout"}
              {nextAction === "DONE" && "Attendance Completed"}
            </button>

            {nextAction === "DONE" && (
              <p className="subtitle">
                You have completed attendance for today ✅
              </p>
            )}

            <button
              className="button secondary"
              onClick={() => {
                logout();
                nav("/login");
              }}
            >
              Logout
            </button>

            {loadingStatus && <p className="subtitle">Loading status...</p>}
            {msg && <p className="success">{msg}</p>}
            {error && <p className="error">{error}</p>}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
