import { memo } from "react";
import { FolderInput } from "lucide-react";
import ButtonSpinner from "../ButtonSpinner";

const MoveActionBar = memo(function MoveActionBar({
  isMobile,
  itemLabel,
  blockedReason,
  isMoving,
  isDisabled,
  onCancel,
  onConfirm,
}) {
  const confirmBlocked = Boolean(blockedReason) || isDisabled || isMoving;
  const buttonBase = {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
    padding: isMobile ? "0 12px" : "9px 18px",
    minHeight: isMobile ? 38 : undefined,
    borderRadius: 8,
    fontSize: isMobile ? 13 : 14,
    fontWeight: 600,
    fontFamily: "Inter,sans-serif",
    whiteSpace: "nowrap",
  };

  return (
    <div
      role="region"
      aria-label="Move items"
      style={{
        display: "flex",
        alignItems: "center",
        gap: isMobile ? 10 : 16,
        background: "var(--surface-tint)",
        border: "1px solid var(--border)",
        borderRadius: 12,
        padding: isMobile ? "8px 10px 8px 12px" : "12px 16px",
        marginBottom: isMobile ? 14 : 20,
        animation: "slideInDown 0.18s ease-out",
      }}
    >
      <div
        style={{ display: "flex", alignItems: "center", gap: 10, flex: 1, minWidth: 0 }}
      >
        <FolderInput
          size={isMobile ? 18 : 20}
          aria-hidden="true"
          style={{ color: "var(--primary)", flexShrink: 0 }}
        />
        <div style={{ minWidth: 0 }}>
          <div
            title={itemLabel}
            style={{
              fontSize: isMobile ? 13 : 14,
              fontWeight: 600,
              color: "var(--text)",
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
          >
            Moving {itemLabel}
          </div>
          {(blockedReason || !isMobile) && (
            <div style={{ fontSize: 12, color: "var(--muted)" }}>
              {blockedReason ?? "Open the destination folder, then tap Move here"}
            </div>
          )}
        </div>
      </div>

      <div style={{ display: "flex", gap: isMobile ? 8 : 10, flexShrink: 0 }}>
        <button
          type="button"
          onClick={onCancel}
          disabled={isMoving}
          style={{
            ...buttonBase,
            background: "var(--surface-hover)",
            color: "var(--text)",
            border: "1px solid var(--border)",
            cursor: isMoving ? "not-allowed" : "pointer",
            opacity: isMoving ? 0.5 : 1,
          }}
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={onConfirm}
          disabled={confirmBlocked}
          style={{
            ...buttonBase,
            background: "var(--primary)",
            color: "#fff",
            border: "none",
            cursor: confirmBlocked ? "not-allowed" : "pointer",
            opacity: confirmBlocked ? 0.5 : 1,
          }}
        >
          {isMoving ? (
            <>
              <ButtonSpinner /> Moving...
            </>
          ) : (
            "Move here"
          )}
        </button>
      </div>
    </div>
  );
});

export default MoveActionBar;
