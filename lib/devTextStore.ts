"use client";

const TEXT_PREFIX = "storyflix:text:";
const BACKUP_PREFIX = "storyflix:text-backup:";
const MAX_BACKUPS = 20;

export type TextStore = {
  [key: string]: string;
};

/**
 * Saves a single text field to the server filesystem database.
 */
export async function saveText(editKey: string, value: string) {
  if (typeof window === "undefined") return;

  try {
    const response = await fetch("/api/save-text", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ key: editKey, value }),
    });

    if (!response.ok) {
      console.error("Failed to save text to server");
    }
  } catch (error) {
    console.error("Error saving text:", error);
  }
}

/**
 * Loads a single text field (returns null since edits are server-merged).
 */
export function loadText(editKey: string): string | null {
  return null;
}

/**
 * Exports all currently saved text as a single object.
 */
export function exportAllText(): TextStore {
  if (typeof window === "undefined") return {};

  const allText: TextStore = {};
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key?.startsWith(TEXT_PREFIX)) {
      const value = localStorage.getItem(key);
      if (value !== null) {
        allText[key.replace(TEXT_PREFIX, "")] = value;
      }
    }
  }
  return allText;
}

/**
 * Creates a timestamped backup of all current text data.
 * Maintains only the latest MAX_BACKUPS snapshots.
 */
export function createBackupSnapshot() {
  if (typeof window === "undefined") return;

  const allText = exportAllText();
  if (Object.keys(allText).length === 0) return;

  const timestamp = Date.now();
  const backupKey = `${BACKUP_PREFIX}${timestamp}`;
  
  localStorage.setItem(backupKey, JSON.stringify(allText));

  // Cleanup old backups
  cleanupBackups();
}

/**
 * Removes old backups to keep storage usage under control.
 */
function cleanupBackups() {
  const backups: { key: string; time: number }[] = [];

  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key?.startsWith(BACKUP_PREFIX)) {
      const timestamp = parseInt(key.replace(BACKUP_PREFIX, ""), 10);
      if (!isNaN(timestamp)) {
        backups.push({ key, time: timestamp });
      }
    }
  }

  // Sort by time descending (newest first)
  backups.sort((a, b) => b.time - a.time);

  // Remove anything beyond MAX_BACKUPS
  if (backups.length > MAX_BACKUPS) {
    backups.slice(MAX_BACKUPS).forEach((backup) => {
      localStorage.removeItem(backup.key);
    });
  }
}

/**
 * Expose recovery utility to window.
 */
if (typeof window !== "undefined") {
  (window as any).STORYFLIX_EXPORT_TEXT = () => {
    const data = exportAllText();
    console.log("--- STORYFLIX TEXT EXPORT ---");
    console.log(JSON.stringify(data, null, 2));
    return data;
  };
}
