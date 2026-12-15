"use client";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div style={{
      minHeight: "100vh",
      display: "grid",
      placeItems: "center",
      padding: "20px",
      background: "#f8fafc"
    }}>
      <div style={{
        maxWidth: "500px",
        width: "100%",
        padding: "40px",
        background: "white",
        borderRadius: "12px",
        boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
        textAlign: "center"
      }}>
        <h1 style={{
          fontSize: "24px",
          color: "#dc2626",
          marginBottom: "16px"
        }}>
          Une erreur est survenue
        </h1>
        <p style={{
          color: "#64748b",
          marginBottom: "24px",
          lineHeight: "1.6"
        }}>
          {error.message || "Une erreur inattendue s'est produite. Veuillez réessayer."}
        </p>
        <button
          onClick={reset}
          style={{
            padding: "12px 24px",
            background: "#2563eb",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            fontSize: "14px",
            fontWeight: "500"
          }}
        >
          Réessayer
        </button>
      </div>
    </div>
  );
}
