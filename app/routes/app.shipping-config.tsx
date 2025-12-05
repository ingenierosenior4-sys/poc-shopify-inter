import { useEffect, useState } from "react";
import { ShippingService } from "app/services/shipping-service";

export default function ShippingConfigPage() {
  const [config, setConfig] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [saveMessage, setSaveMessage] = useState("");

  useEffect(() => {
    async function loadConfig() {
      try {
        // Cargar configuración actual
        setLoading(false);
      } catch (error) {
        console.error("Error loading config:", error);
        setLoading(false);
      }
    }

    loadConfig();
  }, []);

  const handleSaveConfig = async () => {
    try {
      setSaveMessage("Guardando configuración...");
      // Implementar lógica de guardado
      setSaveMessage("✅ Configuración guardada exitosamente");
    } catch (error) {
      setSaveMessage("❌ Error al guardar configuración");
    }
  };

  if (loading) return <p>Cargando configuración...</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>Configuración de Envíos - Interrapidísimo</h1>

      <section style={{ padding: "none" }}>
        <div>
          <div style={{ marginBottom: "20px" }}>
            <h2>Opciones de Envío Disponibles</h2>
            <p>
              Configura las tarifas y opciones de envío para tu tienda.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "20px",
              marginBottom: "20px",
            }}
          >
            {/* Tarjeta: Interrapidísimo Estándar */}
            <div
              style={{
                border: "1px solid #e0e0e0",
                padding: "15px",
                borderRadius: "8px",
                backgroundColor: "#f9f9f9",
              }}
            >
              <h3>Interrapidísimo - Estándar</h3>
              <p>
                <strong>Código:</strong> INTERRAPIDISIMO_STANDARD
              </p>
              <p>
                <strong>Tiempo de entrega:</strong> 1-2 días
              </p>
              <p>
                <strong>Tarifa base:</strong> $8.99 USD
              </p>
              <p style={{ fontSize: "0.9em", color: "#666" }}>
                Entrega puerta a puerta con Interrapidísimo
              </p>
              <button
                style={{
                  backgroundColor: "#008000",
                  color: "white",
                  padding: "8px 16px",
                  border: "none",
                  borderRadius: "4px",
                  cursor: "pointer",
                }}
              >
                Configurar
              </button>
            </div>

            {/* Tarjeta: Interrapidísimo Express */}
            <div
              style={{
                border: "1px solid #e0e0e0",
                padding: "15px",
                borderRadius: "8px",
                backgroundColor: "#f9f9f9",
              }}
            >
              <h3>Interrapidísimo - Express</h3>
              <p>
                <strong>Código:</strong> INTERRAPIDISIMO_EXPRESS
              </p>
              <p>
                <strong>Tiempo de entrega:</strong> Mismo día
              </p>
              <p>
                <strong>Tarifa base:</strong> $17.98 USD
              </p>
              <p style={{ fontSize: "0.9em", color: "#666" }}>
                Entrega express en zonas disponibles
              </p>
              <button
                style={{
                  backgroundColor: "#ff6b00",
                  color: "white",
                  padding: "8px 16px",
                  border: "none",
                  borderRadius: "4px",
                  cursor: "pointer",
                }}
              >
                Configurar
              </button>
            </div>

            {/* Tarjeta: Envío Estándar */}
            <div
              style={{
                border: "1px solid #e0e0e0",
                padding: "15px",
                borderRadius: "8px",
                backgroundColor: "#f9f9f9",
              }}
            >
              <h3>Envío Estándar</h3>
              <p>
                <strong>Código:</strong> STANDARD
              </p>
              <p>
                <strong>Tiempo de entrega:</strong> 5-7 días
              </p>
              <p>
                <strong>Tarifa base:</strong> $6.29 USD
              </p>
              <p style={{ fontSize: "0.9em", color: "#666" }}>
                Envío económico estándar
              </p>
              <button
                style={{
                  backgroundColor: "#0066cc",
                  color: "white",
                  padding: "8px 16px",
                  border: "none",
                  borderRadius: "4px",
                  cursor: "pointer",
                }}
              >
                Configurar
              </button>
            </div>
          </div>

          {saveMessage && (
            <div
              style={{
                padding: "10px",
                marginBottom: "20px",
                backgroundColor: saveMessage.includes("✅")
                  ? "#d4edda"
                  : "#f8d7da",
                color: saveMessage.includes("✅") ? "#155724" : "#721c24",
                borderRadius: "4px",
              }}
            >
              {saveMessage}
            </div>
          )}

          <button
            onClick={handleSaveConfig}
            style={{
              backgroundColor: "#1a1a1a",
              color: "white",
              padding: "10px 20px",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
              fontSize: "16px",
            }}
          >
            Guardar Configuración
          </button>
        </div>
      </section>
    </div>
  );
}
