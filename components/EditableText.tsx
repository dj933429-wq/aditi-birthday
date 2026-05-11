"use client";

import { FormEvent, KeyboardEvent, useEffect, useRef, useState } from "react";
import { loadText, saveText } from "@/lib/devTextStore";

type EditableTextProps = {
  value: string;
  as?: "span" | "p" | "h1" | "h2" | "h3";
  className?: string;
  id?: string;
  multiline?: boolean;
  label?: string;
  editKey?: string;
};

const editorEnabled = process.env.NODE_ENV === "development";

export function EditableText({
  value,
  as: Tag = "span",
  className,
  id,
  multiline = false,
  label = "text",
  editKey
}: EditableTextProps) {
  const textRef = useRef<HTMLElement>(null);
  const [committedValue, setCommittedValue] = useState(value);
  const [draftValue, setDraftValue] = useState(value);
  const [isEditing, setIsEditing] = useState(false);

  // Hydrate from persistence on mount
  useEffect(() => {
    if (editorEnabled && editKey) {
      const persisted = loadText(editKey);
      if (persisted !== null) {
        setCommittedValue(persisted);
        setDraftValue(persisted);
      }
    }
  }, [editKey]);

  // Sync with template defaults ONLY if no persistence exists or if template value changes significantly
  // (But we prioritize persistence if it exists)
  useEffect(() => {
    if (editorEnabled && editKey) {
      const persisted = loadText(editKey);
      if (persisted !== null) {
        // If we have persisted data, we ignore the template 'value' prop
        return;
      }
    }
    setCommittedValue(value);
    setDraftValue(value);
    setIsEditing(false);
  }, [value, editKey]);

  const startEditing = () => {
    setDraftValue(committedValue);
    setIsEditing(true);
    // Use a small delay to ensure the contentEditable is active before focusing
    window.requestAnimationFrame(() => {
      if (textRef.current) {
        textRef.current.focus();
        // Move caret to end
        const range = document.createRange();
        const selection = window.getSelection();
        range.selectNodeContents(textRef.current);
        range.collapse(false);
        selection?.removeAllRanges();
        selection?.addRange(range);
      }
    });
  };

  const save = () => {
    const nextValue = draftValue.trim() || committedValue;
    setCommittedValue(nextValue);
    setDraftValue(nextValue);
    setIsEditing(false);

    // Persist to storage
    if (editorEnabled && editKey) {
      saveText(editKey, nextValue);
    }
  };

  const cancel = () => {
    setDraftValue(committedValue);
    setIsEditing(false);
  };

  const onInput = (event: FormEvent<HTMLElement>) => {
    const nextValue = event.currentTarget.textContent ?? "";
    setDraftValue(nextValue);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === "Escape") {
      event.preventDefault();
      cancel();
      return;
    }

    if (!multiline && event.key === "Enter") {
      event.preventDefault();
      save();
    }
  };

  if (!editorEnabled) {
    return (
      <Tag className={className} id={id}>
        {committedValue}
      </Tag>
    );
  }

  return (
    <span className={`editable-text-wrap ${isEditing ? "is-editing" : ""}`}>
      <Tag
        ref={textRef as never}
        className={className}
        id={id}
        contentEditable={isEditing}
        suppressContentEditableWarning
        onInput={onInput}
        onKeyDown={onKeyDown}
        spellCheck={false}
        aria-label={isEditing ? `Editing ${label}` : undefined}
      >
        {/* 
          IMPORTANT: We only render the text via React when NOT editing.
          When editing, the browser's native contentEditable takes over.
          This prevents React from re-rendering the text node and resetting the caret.
        */}
        {!isEditing ? committedValue : undefined}
      </Tag>
      <span className="text-edit-controls" aria-label={`Edit ${label}`}>
        {isEditing ? (
          <>
            <button className="media-control-button primary" type="button" data-editor-control onClick={save}>
              Save
            </button>
            <button className="media-control-button" type="button" data-editor-control onClick={cancel}>
              Cancel
            </button>
          </>
        ) : (
          <button className="text-edit-button" type="button" data-editor-control onClick={startEditing} aria-label={`Edit ${label}`}>
            Edit
          </button>
        )}
      </span>
    </span>
  );
}
