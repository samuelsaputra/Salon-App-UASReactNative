import React, { useState, useContext, FC } from "react";
import {
  Modal,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Animated,
  Platform,
  Alert,
} from "react-native";
import DateTimePicker, {
  DateTimePickerEvent,
} from "@react-native-community/datetimepicker";
import { Picker } from "@react-native-picker/picker";
import { BookingContext } from "../context/BookingContext";
import { useNavigation } from "@react-navigation/native";

type Props = {
  visible: boolean;
  onClose: () => void;
  serviceId: number;
  serviceName: string;
};

const BookingModal: FC<Props> = ({
  visible,
  onClose,
  serviceId,
  serviceName,
}) => {
  const { addBooking } = useContext(BookingContext);
  const [date, setDate] = useState<Date>(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [addon, setAddon] = useState("none");
  const [notes, setNotes] = useState("");
  const [successAnim] = useState(new Animated.Value(0));
  const [showSuccess, setShowSuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const navigation = useNavigation<any>();

  const resetForm = () => {
    setDate(new Date());
    setAddon("none");
    setNotes("");
  };

  const handleConfirm = async () => {
    setSubmitting(true);

    // Format for MySQL
    const booking_date = date.toISOString().split("T")[0];
    const booking_time = date.toTimeString().split(" ")[0].substring(0, 5);

    const success = await addBooking({
      service_id: serviceId,
      booking_date,
      booking_time,
      notes: notes + (addon !== "none" ? ` (Add-on: ${addon})` : ""),
    });

    setSubmitting(false);

    if (success) {
      // Success animation logic
      setShowSuccess(true);
      Animated.sequence([
        Animated.timing(successAnim, {
          toValue: 1,
          duration: 350,
          useNativeDriver: true,
        }),
        Animated.timing(successAnim, {
          toValue: 0,
          duration: 350,
          delay: 900,
          useNativeDriver: true,
        }),
      ]).start(() => {
        setShowSuccess(false);
        resetForm();
        onClose();
        navigation.navigate("MainTabs", { screen: "MyBookings" });
      });
    } else {
      Alert.alert("Error", "Failed to create booking. Please try again.");
    }
  };

  // Combined date/time handler
  const onChangeDate = (
    event: DateTimePickerEvent,
    selected?: Date | undefined,
    mode?: "date" | "time"
  ) => {
    if (Platform.OS === "android") {
      if (event.type === "dismissed") {
        setShowDatePicker(false);
        setShowTimePicker(false);
        return;
      }
    }

    if (selected) {
      const newDate = new Date(date);
      if (mode === "date") {
        newDate.setFullYear(
          selected.getFullYear(),
          selected.getMonth(),
          selected.getDate()
        );
      } else {
        newDate.setHours(selected.getHours(), selected.getMinutes(), 0, 0);
      }
      setDate(newDate);
    }

    setShowDatePicker(false);
    setShowTimePicker(false);
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.modalContainer}>
          {showSuccess ? (
            <Animated.View
              style={[
                styles.successPopup,
                { opacity: successAnim, transform: [{ scale: successAnim }] },
              ]}
            >
              <Text style={styles.successText}>✅ Booking Confirmed!</Text>
            </Animated.View>
          ) : (
            <>
              <Text style={styles.title}>Book {serviceName}</Text>

              <Text style={styles.label}>Select Date & Time</Text>
              <TouchableOpacity
                style={styles.selector}
                onPress={() => setShowDatePicker(true)}
              >
                <Text style={styles.selectorText}>
                  📅 {date.toLocaleDateString()}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.selector}
                onPress={() => setShowTimePicker(true)}
              >
                <Text style={styles.selectorText}>
                  ⏰{" "}
                  {date.toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </Text>
              </TouchableOpacity>

              {/* Render pickers only when needed */}
              {showDatePicker && (
                <DateTimePicker
                  value={date}
                  mode="date"
                  display={Platform.OS === "ios" ? "spinner" : "calendar"}
                  onChange={(e, selected) => onChangeDate(e, selected, "date")}
                  minimumDate={new Date()}
                />
              )}
              {showTimePicker && (
                <DateTimePicker
                  value={date}
                  mode="time"
                  display={Platform.OS === "ios" ? "spinner" : "clock"}
                  onChange={(e, selected) => onChangeDate(e, selected, "time")}
                />
              )}

              <Text style={styles.label}>Add-ons</Text>
              <Picker
                selectedValue={addon}
                onValueChange={(itemValue) => setAddon(itemValue)}
                style={styles.picker}
              >
                <Picker.Item label="None" value="none" />
                <Picker.Item label="Head Massage" value="massage" />
                <Picker.Item label="Hair Serum" value="serum" />
                <Picker.Item label="Blow Dry" value="blowdry" />
              </Picker>

              <TextInput
                placeholder="Additional notes (optional)"
                style={[styles.input, { height: 80 }]}
                multiline
                value={notes}
                onChangeText={setNotes}
              />

              <TouchableOpacity
                style={[
                  styles.confirmButton,
                  submitting && { backgroundColor: "#ccc" },
                ]}
                onPress={handleConfirm}
                disabled={submitting}
              >
                <Text style={styles.confirmText}>
                  {submitting ? "Processing..." : "Confirm Booking"}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={onClose}
                style={styles.closeButton}
                disabled={submitting}
              >
                <Text style={styles.closeText}>Cancel</Text>
              </TouchableOpacity>
            </>
          )}
        </View>
      </View>
    </Modal>
  );
};

export default BookingModal;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContainer: {
    backgroundColor: "#fff",
    borderRadius: 16,
    width: "92%",
    padding: 18,
    elevation: 5,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#E91E63",
    textAlign: "center",
    marginBottom: 15,
  },
  label: {
    fontSize: 14,
    color: "#444",
    marginBottom: 6,
    fontWeight: "600",
  },
  input: {
    borderWidth: 1,
    borderColor: "#DDD",
    borderRadius: 8,
    padding: 10,
    marginBottom: 12,
    fontSize: 14,
  },
  selector: {
    backgroundColor: "#FFF3F7",
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#FCE4EC",
  },
  selectorText: {
    color: "#333",
    fontSize: 14,
  },
  picker: {
    marginBottom: 10,
  },
  confirmButton: {
    backgroundColor: "#E91E63",
    padding: 14,
    borderRadius: 10,
    marginTop: 6,
  },
  confirmText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 16,
  },
  closeButton: {
    marginTop: 12,
    alignItems: "center",
  },
  closeText: {
    color: "#777",
  },
  successPopup: {
    alignItems: "center",
    paddingVertical: 30,
  },
  successText: {
    backgroundColor: "#4CAF50",
    color: "#fff",
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    fontWeight: "bold",
  },
});
