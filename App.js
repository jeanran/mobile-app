import { StatusBar } from "expo-status-bar";
import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Alert,
} from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Swiper from "react-native-swiper"; 
import { Ionicons } from "@expo/vector-icons"; 

export default function App() {
  const mottos = [
    "Always learning, always improving.",
    "Turning ideas into meaningful designs.",
    "Time is gold.",
  ];

  const [motto, setMotto] = useState(
    "Everything will fall into place."
  );

  const [personalInfo, setPersonalInfo] = useState({
    course: "BS Information Technology",
    yearLevel: "3rd Year",
    school: "USTP",
    address: "Lapaz 1, Agora, CDO",
    email: "ranoajeanalie@gmail.com",
    goal: "Web Designer / Developer",
  });

  
  const [editingField, setEditingField] = useState(null);
  
  const [tempValue, setTempValue] = useState("");

  
  const [showAbout, setShowAbout] = useState(false);

  
  const hobbies = [
    { name: "Reading Wattpad stories", icon: "book" },
    { name: "Watching K-dramas", icon: "tv" },
    { name: "Dancing", icon: "musical-notes" },
  ];
  
  useEffect(() => {
    const loadPersonalInfo = async () => {
      try {
        const storedInfo = await AsyncStorage.getItem("personalInfo");
        if (storedInfo) {
          setPersonalInfo(JSON.parse(storedInfo));
        }
      } catch (error) {
        console.error("Failed to load personal info:", error);
      }
    };
    loadPersonalInfo();
  }, []);

  
  const savePersonalInfo = async (newInfo) => {
    try {
      await AsyncStorage.setItem("personalInfo", JSON.stringify(newInfo));
    } catch (error) {
      console.error("Failed to save personal info:", error);
    }
  };

  const showMotto = () => {
    const randomIndex = Math.floor(Math.random() * mottos.length);
    setMotto(mottos[randomIndex]);
  };

  
  const startEditing = (field, currentValue) => {
    setEditingField(field);
    setTempValue(currentValue);
  };

  
  const saveEdit = () => {
    if (tempValue.trim() === "") {
      Alert.alert("Error", "Field cannot be empty.");
      return;
    }
    
    if (editingField === "email" && !/\S+@\S+\.\S+/.test(tempValue)) {
      Alert.alert("Error", "Please enter a valid email address.");
      return;
    }
    const updatedInfo = { ...personalInfo, [editingField]: tempValue };
    setPersonalInfo(updatedInfo);
    savePersonalInfo(updatedInfo); 
    setEditingField(null);
    setTempValue("");
  };

  
  const cancelEdit = () => {
    setEditingField(null);
    setTempValue("");
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1 }}>
        <ScrollView
          contentContainerStyle={styles.container}
          showsVerticalScrollIndicator={false}
        >
          {/* PROFILE */}
          <View style={styles.profileCard}>
            <Image
              source={require("./assets/profile.png")}
              style={styles.image}
            />
            <Text style={styles.hello}>Hi there!</Text>
            <Text style={styles.iam}>
            I am <Text style={styles.name}>Jeanalie A. Rañoa</Text>
            </Text>
          </View>

          {/* MOTTO */}
          <View style={styles.card}>
            <Text style={styles.motto}>{motto}</Text>
            <TouchableOpacity style={styles.button} onPress={showMotto}>
              <Text style={styles.buttonText}>My Motto</Text>
            </TouchableOpacity>
          </View>

          {/* PERSONAL INFO */}
          <View style={styles.card}>
            <Text style={styles.sectionTitle}>Personal Information</Text>

            <Info
              label="Course"
              value={personalInfo.course}
              field="course"
              isEditing={editingField === "course"}
              tempValue={tempValue}
              onEdit={startEditing}
              onSave={saveEdit}
              onCancel={cancelEdit}
              onChangeText={setTempValue}
            />
            <Info
              label="Year Level"
              value={personalInfo.yearLevel}
              field="yearLevel"
              isEditing={editingField === "yearLevel"}
              tempValue={tempValue}
              onEdit={startEditing}
              onSave={saveEdit}
              onCancel={cancelEdit}
              onChangeText={setTempValue}
            />
            <Info
              label="School"
              value={personalInfo.school}
              field="school"
              isEditing={editingField === "school"}
              tempValue={tempValue}
              onEdit={startEditing}
              onSave={saveEdit}
              onCancel={cancelEdit}
              onChangeText={setTempValue}
            />
            <Info
              label="Address"
              value={personalInfo.address}
              field="address"
              isEditing={editingField === "address"}
              tempValue={tempValue}
              onEdit={startEditing}
              onSave={saveEdit}
              onCancel={cancelEdit}
              onChangeText={setTempValue}
            />
            <Info
              label="Email"
              value={personalInfo.email}
              field="email"
              isEditing={editingField === "email"}
              tempValue={tempValue}
              onEdit={startEditing}
              onSave={saveEdit}
              onCancel={cancelEdit}
              onChangeText={setTempValue}
            />
            <Info
              label="Goal"
              value={personalInfo.goal}
              field="goal"
              isEditing={editingField === "goal"}
              tempValue={tempValue}
              onEdit={startEditing}
              onSave={saveEdit}
              onCancel={cancelEdit}
              onChangeText={setTempValue}
            />
          </View>

          {/* ABOUT */}
          <View style={styles.card}>
            <TouchableOpacity onPress={() => setShowAbout(!showAbout)}>
              <Text style={styles.sectionTitle}>About Me</Text>
            </TouchableOpacity>
            {showAbout && (
              <Text style={styles.text}>
                I am a 3rd year BSIT student who loves learning and discovering new things.
              </Text>
            )}
          </View>

          {/* SKILLS */}
          <View style={styles.card}>
            <Text style={styles.sectionTitle}>Skills</Text>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>UI / UX Design</Text>
            </View>
          </View>

          {/* HOBBIES */}
          <View style={styles.card}>
            <Text style={styles.sectionTitle}>Hobbies</Text>
            <Swiper
              style={styles.wrapper}
              showsButtons={false}
              showsPagination={true}
              paginationStyle={styles.pagination}
              dotStyle={styles.dot}
              activeDotStyle={styles.activeDot}
            >
              {hobbies.map((hobby, index) => (
                <View key={index} style={styles.flashCard}>
                  <Ionicons name={hobby.icon} size={50} color="#0f2c0d" />
                  <Text style={styles.hobbyText}>{hobby.name}</Text>
                </View>
              ))}
            </Swiper>
          </View>

          <StatusBar style="light" />
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}


const Info = ({
  label,
  value,
  field,
  isEditing,
  tempValue,
  onEdit,
  onSave,
  onCancel,
  onChangeText,
}) => (
  <View style={styles.infoRow}>
    <Text style={styles.label}>{label}</Text>
    {isEditing ? (
      <View style={styles.editContainer}>
        <TextInput
          style={styles.input}
          value={tempValue}
          onChangeText={onChangeText}
          autoFocus
        />
        <View style={styles.buttonRow}>
          <TouchableOpacity style={styles.saveButton} onPress={onSave}>
            <Text style={styles.buttonText}>Save</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.cancelButton} onPress={onCancel}>
            <Text style={styles.cancelText}>Cancel</Text>
          </TouchableOpacity>
        </View>
      </View>
    ) : (
      <TouchableOpacity onPress={() => onEdit(field, value)}>
        <Text style={styles.value}>{value}</Text>
      </TouchableOpacity>
    )}
  </View>
);

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#0f2c0d",
    padding: 20,
    paddingBottom: 40,
  },

  profileCard: {
    alignItems: "center",
    marginBottom: 20,
    shadowColor: "#ede8d0",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 10,
    elevation: 10,
  },

  image: {
    width: 180,
    height: 180,
    borderRadius: 90,
    borderWidth: 4,
    borderColor: "#ede8d0",
    marginBottom: 15,
    shadowColor: "#ede8d0",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 15,
    elevation: 15,
  },

  hello: {
    color: "#ede8d0",
    fontSize: 25,
    fontWeight: "bold",
    fontFamily: "sans-serif",
    marginBottom: 6,
  },
  iam: {
    fontSize: 18,
    lineHeight: 24,
    color: "#ebf1ea",
  },
  
  name: {
    color: "#ede8d0",
    fontSize: 18,
    fontWeight: "bold",
  },

  card: {
    backgroundColor: "#ede8d0",
    borderRadius: 16,
    padding: 20,
    marginBottom: 18,
    shadowColor: "#0f2c0d",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 12,
    color: "#0f2c0d",
  },

  text: {
    fontSize: 16,
    lineHeight: 24,
    color: "#0f2c0d",
  },

  motto: {
    fontStyle: "italic",
    textAlign: "center",
    marginBottom: 15,
    fontSize: 16,
    color: "#0f2c0d",
  },

  button: {
    alignSelf: "center",
    backgroundColor: "#0f2c0d",
    paddingVertical: 10,
    paddingHorizontal: 28,
    borderRadius: 25,
    shadowColor: "#ede8d0",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.7,
    shadowRadius: 8,
    elevation: 8,
  },

  buttonText: {
    color: "#fff",
    fontWeight: "900",
    fontSize: 16,
  },

  infoRow: {
    marginBottom: 8,
  },

  label: {
    fontWeight: "bold",
    fontSize: 14,
    color: "#0f2c0d",
  },

  value: {
    fontSize: 15,
    color: "#0f2c0d",
  },

  
  editContainer: {
    flex: 1,
  },

  input: {
    borderWidth: 1,
    borderColor: "#0f2c0d",
    borderRadius: 8,
    padding: 8,
    fontSize: 15,
    color: "#0f2c0d",
    backgroundColor: "#fff",
    marginBottom: 8,
  },

  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  saveButton: {
    backgroundColor: "#0f2c0d",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 15,
    shadowColor: "#ede8d0",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 6,
    elevation: 6,
  },

  cancelButton: {
    backgroundColor: "transparent",
    paddingVertical: 6,
    paddingHorizontal: 12,
  },

  cancelText: {
    color: "#0f2c0d",
    fontWeight: "bold",
    fontSize: 14,
  },

  badge: {
    alignSelf: "flex-start",
    backgroundColor: "#0f2c0d",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 25,
    shadowColor: "#ede8d0",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 6,
    elevation: 6,
  },

  badgeText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "bold",
  },

  
  wrapper: {
    height: 150, 
  },
  flashCard: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 20,
    marginHorizontal: 10,
    shadowColor: "#0f2c0d",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
  },
  hobbyText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#0f2c0d",
    marginTop: 10,
    textAlign: "center",
  },
  pagination: {
    bottom: -25,
  },
  dot: {
    backgroundColor: "#0f2c0d",
    opacity: 0.3,
  },
  activeDot: {
    backgroundColor: "#0f2c0d",
    opacity: 1,
  },
});