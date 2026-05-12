"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";
import { getToken, decodeToken } from "@/lib/auth";
import { useRouter } from "next/navigation";

import { Card, CardHeader, CardTitle, CardContent, Button, Input, ImageUpload } from "@/components/ui";

export default function RestaurantAdminProfilePage() {
  const [username, setUsername] = useState("");
  const [profilePicture, setProfilePicture] = useState("");
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [saving, setSaving] = useState(false);

  const token = getToken();
  const router = useRouter();

  useEffect(() => {
    if (!token) {
      router.push("/login");
      return;
    }

    const user = decodeToken();
    setCurrentUser(user);
    
    // Load current profile data
    fetchProfile();
  }, []);

  async function fetchProfile() {
    try {
      const user = decodeToken();
      if (user) {
        setUsername(user.username || "");
        setProfilePicture(user.profilePicture || "");
      }
    } catch (err) {
      console.error("Failed to fetch profile:", err);
    }
  }

  async function saveProfile() {
    try {
      setSaving(true);
      const res = await apiFetch("/users/profile", {
        method: "PATCH",
        body: JSON.stringify({
          username: username || undefined,
          profilePicture: profilePicture || undefined,
        }),
      });

      if (!res.ok) {
        alert("Failed to update profile");
        return;
      }

      alert("Profile updated successfully! Please log in again to see changes.");
    } catch (err) {
      console.error("Failed to update profile:", err);
      alert("Failed to update profile");
    } finally {
      setSaving(false);
    }
  }

  return (
    <>
      <div className="profile-content stagger-children">
        <Card variant="elevated" padding="lg">
          <CardHeader>
            <CardTitle>Profile Information</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="profile-form">
              {/* Current Profile Preview */}
              <div className="profile-preview">
                <div className="avatar-large">
                  {profilePicture ? (
                    <img src={profilePicture} alt={username || currentUser?.email} />
                  ) : (
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                      <circle cx="12" cy="7" r="4" />
                    </svg>
                  )}
                </div>
                <div className="profile-info">
                  <h3>{username || currentUser?.email}</h3>
                  <p>{currentUser?.email}</p>
                  <span className="role-badge">Restaurant Admin</span>
                </div>
              </div>

              {/* Edit Form */}
              <div className="form-section">
                <Input
                  label="Username"
                  type="text"
                  placeholder="Enter your username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  icon={
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                      <circle cx="12" cy="7" r="4" />
                    </svg>
                  }
                />
                <ImageUpload
                  label="Profile Picture"
                  value={profilePicture}
                  onChange={setProfilePicture}
                  folder="profile"
                  disabled={saving}
                />
              </div>

              <Button
                variant="primary"
                onClick={saveProfile}
                loading={saving}
              >
                Save Profile
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card variant="elevated" padding="lg">
          <CardHeader>
            <CardTitle>Account Information</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="info-grid">
              <div className="info-item">
                <span className="info-label">Email</span>
                <span className="info-value">{currentUser?.email}</span>
              </div>
              <div className="info-item">
                <span className="info-label">Role</span>
                <span className="info-value">Restaurant Admin</span>
              </div>
              <div className="info-item">
                <span className="info-label">User ID</span>
                <span className="info-value">{currentUser?.sub}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <style jsx>{`
        .profile-content {
          display: flex;
          flex-direction: column;
          gap: 2rem;
          max-width: 800px;
        }

        .profile-form {
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }

        .profile-preview {
          display: flex;
          align-items: center;
          gap: 1.5rem;
          padding: 2rem;
          background: var(--surface-hover);
          border-radius: var(--radius-lg);
        }

        .avatar-large {
          width: 96px;
          height: 96px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: var(--radius-lg);
          background: var(--gradient-primary);
          color: white;
          flex-shrink: 0;
          overflow: hidden;
        }

        .avatar-large img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .profile-info {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .profile-info h3 {
          font-size: 1.5rem;
          font-weight: 600;
          color: var(--foreground);
          margin: 0;
        }

        .profile-info p {
          color: var(--foreground-secondary);
          margin: 0;
        }

        .role-badge {
          display: inline-block;
          padding: 0.25rem 0.75rem;
          background: var(--primary-light);
          color: var(--primary);
          border-radius: var(--radius-md);
          font-size: 0.875rem;
          font-weight: 500;
          width: fit-content;
        }

        .form-section {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .info-grid {
          display: grid;
          gap: 1.5rem;
        }

        .info-item {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          padding: 1rem;
          background: var(--surface-hover);
          border-radius: var(--radius-md);
        }

        .info-label {
          font-size: 0.875rem;
          color: var(--foreground-secondary);
          font-weight: 500;
        }

        .info-value {
          font-size: 1rem;
          color: var(--foreground);
          font-weight: 500;
          word-break: break-all;
        }

        @media (max-width: 768px) {
          .profile-preview {
            flex-direction: column;
            text-align: center;
          }

          .profile-info {
            align-items: center;
          }
        }
      `}</style>
    </>
  );
}
