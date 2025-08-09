import { useFocusEffect, useNavigation } from "@react-navigation/native";
import React, { useEffect, useRef } from "react";
import { View, Text, StyleSheet, Button, BackHandler, AppState } from "react-native";

const UserDetail = ({ route }) => {
  const { user } = route.params;
  console.log(route.params)

  const navigation = useNavigation();

  const appState = useRef(AppState.currentState)

  useEffect(()=>{
    const subscription = AppState.addEventListener("change",nextAppState=>{
        if(appState.current.match("active") && nextAppState.match("inactive|background")){
            console.log("Uygulama arka planda")
        }

        if (
            appState.current.match(/background|inactive/) &&
            nextAppState === "active"
          ) {
            console.log("Uygulama tekrar ön planda!");
          }
    
          appState.current = nextAppState;

    })

    return () => {
        subscription.remove();
      };
  },[])


  useEffect(() => {
    const backAction = () => {
      navigation.goBack();
      return true;
    };

    const backHandler = BackHandler.addEventListener(
      "hardwareBackPress",
      backAction
    );

    return () => backHandler.remove();
  }, [navigation]);

  useFocusEffect(
    React.useCallback(()=>{
        console.log("SAYFA AÇILDI")

        return  ()=>{
            console.log("SAYFA KAPANDI")
        }
    })
  )

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.name}>{user.name}</Text>
        <Text style={styles.infoLabel}>✉️ Email:</Text>
        <Text style={styles.infoValue}>{user.email}</Text>

        <Text style={styles.infoLabel}>📞 Phone:</Text>
        <Text style={styles.infoValue}>{user.phone}</Text>

        <Text style={styles.infoLabel}>🌐 Website:</Text>
        <Text style={styles.infoValue}>{user.website}</Text>

        <Text style={styles.infoLabel}>🏢 Company:</Text>
        <Text style={styles.infoValue}>{user.company.name}</Text>

        <Text style={styles.infoLabel}>📍 Address:</Text>
        <Text style={styles.infoValue}>
          {user.address.street}, {user.address.city}
        </Text>
        <View>
          <Button title="Geri dön" onPress={() => navigation.goBack()} />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f2f2f2",
    padding: 16,
    justifyContent: "center",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 20,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 4,
  },
  name: {
    fontSize: 26,
    fontWeight: "700",
    marginBottom: 16,
    color: "#333",
    textAlign: "center",
  },
  infoLabel: {
    fontWeight: "600",
    marginTop: 12,
    color: "#555",
  },
  infoValue: {
    color: "#333",
    fontSize: 16,
    marginTop: 4,
  },
});

export default UserDetail;
