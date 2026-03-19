import { View, Text } from "react-native";
import styles from "../css/contatoStyle";

export default function Perfil() {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Tela de Contatos</Text>
      <Text style={styles.texto}>Terceira aba</Text>
    </View>
  );
}