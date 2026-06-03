import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useAuth } from "../context/AuthContext";

export default function HomeScreen() {
  const { userRole, logout } = useAuth();

  return (
    <View style={s.container}>
      <Text style={s.titulo}>Inicio</Text>
      <Text style={s.info}>Usuario activo: <Text style={s.rol}>{userRole}</Text></Text>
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
    marginBottom: 12,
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