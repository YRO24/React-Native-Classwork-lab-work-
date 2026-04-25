import { useNavigation } from '@react-navigation/native';
import React, { useState } from 'react';
import {
  Alert,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import * as ImagePicker from 'expo-image-picker';
import * as Location from 'expo-location';

export default function HardwareScreen() {
  const navigation = useNavigation();
  const [imageUri, setImageUri] = useState<string | null>(null);
  const [showCamera, setShowCamera] = useState(false);
  const [location, setLocation] = useState<Location.LocationObject | null>(null);

  const [cameraPermission, requestCameraPermission] = useCameraPermissions();

  // ─── Image Picker ───
  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission Denied', 'Gallery access is required.');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      quality: 0.8,
    });

    if (!result.canceled) {
      setImageUri(result.assets[0].uri);
    }
  };

  // ─── Camera Toggle ───
  const toggleCamera = async () => {
    if (showCamera) {
      setShowCamera(false);
      return;
    }

    if (!cameraPermission?.granted) {
      const permission = await requestCameraPermission();
      if (!permission.granted) {
        Alert.alert('Permission Denied', 'Camera access is required.');
        return;
      }
    }

    setShowCamera(true);
  };

  // ─── Location ───
  const fetchLocation = async () => {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission Denied', 'Location access is required.');
      return;
    }

    const loc = await Location.getCurrentPositionAsync({});
    setLocation(loc);
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backText}>← Back</Text>
        </Pressable>
        <Text style={styles.headerTitle}>Device Hardware</Text>
        <View style={{ width: 60 }} />
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
      >
        {/* ─── Image Picker Section ─── */}
        <View style={styles.section}>
          <Pressable style={styles.button} onPress={pickImage}>
            <Text style={styles.buttonText}>📷 Pick from Gallery</Text>
          </Pressable>
          {imageUri && (
            <Image source={{ uri: imageUri }} style={styles.imagePreview} />
          )}
        </View>

        {/* ─── Camera Section ─── */}
        <View style={styles.section}>
          <Pressable style={[styles.button, styles.cameraBtn]} onPress={toggleCamera}>
            <Text style={styles.buttonText}>
              {showCamera ? '✕ Close Camera' : '📸 Open Camera'}
            </Text>
          </Pressable>
          {showCamera && (
            <View style={styles.cameraContainer}>
              <CameraView style={styles.camera} facing="back" />
            </View>
          )}
        </View>

        {/* ─── Location Section ─── */}
        <View style={styles.section}>
          <Pressable style={[styles.button, styles.locationBtn]} onPress={fetchLocation}>
            <Text style={styles.buttonText}>📍 Get Location</Text>
          </Pressable>
          {location && (
            <View style={styles.locationCard}>
              <Text style={styles.locationText}>
                Latitude: {location.coords.latitude.toFixed(6)}
              </Text>
              <Text style={styles.locationText}>
                Longitude: {location.coords.longitude.toFixed(6)}
              </Text>
            </View>
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#FF6B6B',
    paddingTop: 50,
    paddingBottom: 16,
    paddingHorizontal: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  backBtn: {
    paddingVertical: 4,
    paddingHorizontal: 8,
  },
  backText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  headerTitle: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
  },
  scroll: {
    flex: 1,
  },
  content: {
    padding: 20,
    alignItems: 'center',
  },
  section: {
    width: '100%',
    marginBottom: 24,
    alignItems: 'center',
  },
  button: {
    backgroundColor: '#6C63FF',
    paddingHorizontal: 30,
    paddingVertical: 14,
    borderRadius: 12,
    width: '100%',
    alignItems: 'center',
  },
  cameraBtn: {
    backgroundColor: '#FF6B6B',
  },
  locationBtn: {
    backgroundColor: '#4ECDC4',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  imagePreview: {
    width: 250,
    height: 250,
    borderRadius: 12,
    marginTop: 16,
  },
  cameraContainer: {
    width: '100%',
    height: 300,
    borderRadius: 12,
    overflow: 'hidden',
    marginTop: 16,
  },
  camera: {
    flex: 1,
  },
  locationCard: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginTop: 16,
    width: '100%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  locationText: {
    fontSize: 16,
    color: '#333',
    marginBottom: 4,
  },
});
