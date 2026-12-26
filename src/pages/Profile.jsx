import { useEffect, useState } from "react";
import axios from "axios";
import { serverEndpoint } from "../config/appConfig";

// Match the profile controller's format and length limits.
const upiPattern = /^[\w.-]{2,256}@[\w.-]{2,64}$/;

function Profile() {
    const [saved, setSaved] = useState(null);
    const [draft, setDraft] = useState("");
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    useEffect(() => {
        const controller = new AbortController();
        axios.get(`${serverEndpoint}/profile/get-user-info`, {
            withCredentials: true,
            signal: controller.signal,
        }).then(({ data }) => {
            const upiId = data.user.upiId || "";
            setSaved(upiId);
            setDraft(upiId);
        }).catch(() => {
            if (!controller.signal.aborted) {
                setError("Could not load your profile. Refresh the page to try again.");
            }
        });
        return () => controller.abort();
    }, []);

    async function save(upiId) {
        setError("");
        setSuccess("");
        setSaving(true);
        try {
            const { data } = await axios.put(
                `${serverEndpoint}/profile/upi`,
                { upiId },
                { withCredentials: true }
            );
            const updated = data.user.upiId || "";
            setSaved(updated);
            setDraft(updated);
            setSuccess(updated ? "UPI ID saved." : "UPI ID removed.");
        } catch (err) {
            setError(err.response?.data?.message || "Could not save your changes. Try again.");
        } finally {
            setSaving(false);
        }
    }

    function submit(event) {
        event.preventDefault();
        const upiId = draft.trim();
        if (upiId.length > 100 || !upiPattern.test(upiId)) {
            setError("Enter a UPI ID like name@bank with at least two characters on each side and up to 100 total.");
            return;
        }
        save(upiId);
    }

    return (
        <main className="container py-5">
            <div className="col-md-8 col-lg-6 mx-auto">
                <h2 className="fw-bold mb-4">My Profile</h2>
                <div className="card border-0 shadow rounded-4 p-4">
                    {error && <div role="alert" className="alert alert-danger">{error}</div>}
                    {success && <div role="status" className="alert alert-success">{success}</div>}
                    {saved === null ? (
                        !error && <span role="status">Loading profile...</span>
                    ) : (
                        <form onSubmit={submit}>
                            <label className="form-label fw-bold" htmlFor="upiId">UPI ID</label>
                            <input
                                id="upiId"
                                className="form-control"
                                placeholder="name@bank"
                                aria-describedby="upiHelp"
                                autoCapitalize="none"
                                spellCheck={false}
                                disabled={saving}
                                value={draft}
                                onChange={(event) => {
                                    setDraft(event.target.value);
                                    setError("");
                                    setSuccess("");
                                }}
                            />
                            <p id="upiHelp" className="form-text mb-4">
                                Group members can see this ID when they owe you money.
                            </p>
                            <div className="d-flex flex-wrap gap-2">
                                <button className="btn btn-primary" disabled={saving || draft.trim() === saved}>
                                    {saving ? "Saving..." : "Save UPI ID"}
                                </button>
                                {saved && (
                                    <button
                                        type="button"
                                        className="btn btn-outline-danger"
                                        disabled={saving}
                                        onClick={() => {
                                            if (window.confirm("Remove your saved UPI ID?")) save("");
                                        }}
                                    >
                                        Remove UPI ID
                                    </button>
                                )}
                            </div>
                        </form>
                    )}
                </div>
            </div>
        </main>
    );
}

export default Profile;
