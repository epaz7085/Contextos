import { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, Alert } from "react-native";
import { useAuth } from "../context/AuthContext";

type UserRole = "admin" | "common";

export default function LoginScreen() {
  const { login } = useAuth();
  const [picked, setPicked] = useState<UserRole | null>(null);

  const handleEntrar = () => {
    if (!picked) {
      Alert.alert("Aviso", "Debes seleccionar un tipo de usuario.");
      return;
    }
    login(picked);
  };

  return (
    <View style={s.container}>
      <Text style={s.titulo}>Acceso al sistema</Text>
      <Text style={s.subtitulo}>Selecciona tu tipo de usuario</Text>

      <TouchableOpacity
        style={[s.opcion, picked === "admin" && s.opcionActiva]}
        onPress={() => setPicked("admin")}
      >
        <Text style={[s.opcionTexto, picked === "admin" && s.opcionTextoActivo]}>
          Administrador
        </Text>
        <Text style={s.opcionDesc}>Acceso completo</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[s.opcion, picked === "common" && s.opcionActiva]}
        onPress={() => setPicked("common")}
      >
        <Text style={[s.opcionTexto, picked === "common" && s.opcionTextoActivo]}>
          Usuario común
        </Text>
        <Text style={s.opcionDesc}>Acceso limitado</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[s.boton, !picked && s.botonDesactivado]}
        onPress={handleEntrar}
      >
        <Text style={s.botonTexto}>Ingresar</Text>
      </TouchableOpacity>
    </View>
  );
}

const s = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 24,
    justifyContent: "center",
  },
  titulo: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#222",
    marginBottom: 6,
  },
  subtitulo: {
    fontSize: 14,
    color: "#777",
    marginBottom: 32,
  },
  opcion: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 16,
    marginBottom: 12,
    backgroundColor: "#f9f9f9",
  },
  opcionActiva: {
    borderColor: "#2e7d32",
    backgroundColor: "#e8f5e9",
  },
  opcionTexto: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
  },
  opcionTextoActivo: {
    color: "#2e7d32",
  },
  opcionDesc: {
    fontSize: 12,
    color: "#999",
    marginTop: 2,
  },
  boton: {
    marginTop: 16,
    backgroundColor: "#2e7d32",
    padding: 14,
    borderRadius: 8,
    alignItems: "center",
  },
  botonDesactivado: {
    backgroundColor: "#a5d6a7",
  },
  botonTexto: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});