import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useAuth } from "../context/AuthContext";

export default function SettingsScreen() {
  const { userRole, logout } = useAuth();

  return (
    <View style={s.container}>
      <Text style={s.titulo}>Configuración</Text>
      <View style={s.aviso}>
        <Text style={s.avisoTexto}>Zona exclusiva para administradores</Text>
      </View>
      <Text style={s.info}>Rol actual: <Text style={s.rol}>{userRole}</Text></Text>
      <TouchableOpacity style={s.boton} onPress={logout}>
        <Text style={s.botonTexto}>Cerrar sesión</Text>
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
    fontSize: 24,
    fontWeight: "bold",
    color: "#222",
    marginBottom: 16,
  },
  aviso: {
    backgroundColor: "#f1f8e9",
    borderLeftWidth: 4,
    borderLeftColor: "#2e7d32",
    padding: 12,
    marginBottom: 16,
    borderRadius: 4,
  },
  avisoTexto: {
    color: "#33691e",
    fontSize: 13,
  },
  info: {
    fontSize: 15,
    color: "#555",
    marginBottom: 40,
  },
  rol: {
    fontWeight: "bold",
    color: "#2e7d32",
  },
  boton: {
    backgroundColor: "#ffebee",
    padding: 14,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#ef9a9a",
    alignItems: "center",
  },
  botonTexto: {
    color: "#c62828",
    fontWeight: "600",
    fontSize: 15,
  },
});