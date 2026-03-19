import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f2f2f2",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  imagem: {
    width: 120,
    height: 120,
    marginBottom: 20,
    resizeMode: "contain",
  },
  titulo: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 10,
  },
  texto: {
    fontSize: 16,
    textAlign: "center",
  },
  contCard: {
    justifyContent: "center",
    width: "100%",
    flexDirection: "row",
    paddingInline: 5,
    gap: 20,
    marginTop: 30,
    flexWrap: "wrap"
  },
  card: {
    backgroundColor: "ffffff",
    width: "40%",
    height: 200,
    borderRadius: 20,
    boxShadow: "2px 3px 10px #000000"
  },
});

export default styles;