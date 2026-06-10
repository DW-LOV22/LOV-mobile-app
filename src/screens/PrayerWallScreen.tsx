import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, Picker } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { Colors } from '../constants/colors';
import { categoryIcons } from '../constants/data';
import Toast from '../components/Toast';

interface PrayerRequest {
  name: string;
  request: string;
  category: string;
  time: string;
}

const PrayerWallScreen = () => {
  const [prayers, setPrayers] = useState<PrayerRequest[]>([]);
  const [name, setName] = useState('');
  const [prayerText, setPrayerText] = useState('');
  const [category, setCategory] = useState('Health & Healing');
  const [toastVisible, setToastVisible] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  useEffect(() => {
    loadPrayers();
  }, []);

  const loadPrayers = async () => {
    try {
      const saved = await AsyncStorage.getItem('lov_prayers');
      if (saved) {
        setPrayers(JSON.parse(saved));
      }
    } catch (error) {
      console.error('Error loading prayers:', error);
    }
  };

  const submitPrayer = async () => {
    if (!prayerText.trim()) {
      showToast('Please write your prayer request ✨');
      return;
    }

    const newPrayer: PrayerRequest = {
      name: name.trim() || 'Anonymous',
      request: prayerText.trim(),
      category,
      time: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
    };

    try {
      const updated = [newPrayer, ...prayers];
      await AsyncStorage.setItem('lov_prayers', JSON.stringify(updated));
      setPrayers(updated);
      setName('');
      setPrayerText('');
      setCategory('Health & Healing');
      showToast('Your request has been added 🙏');
    } catch (error) {
      console.error('Error saving prayer:', error);
    }
  };

  const showToast = (message: string) => {
    setToastMessage(message);
    setToastVisible(true);
    setTimeout(() => setToastVisible(false), 3000);
  };

  const categories = ['Health & Healing', 'Family', 'Provision', 'Guidance', 'Praise Report', 'Other'];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.sectionLabel}>Lift Each Other Up</Text>
        <Text style={styles.title}>Prayer Wall</Text>
      </View>

      <View style={styles.submitBox}>
        <Text style={styles.submitTitle}>Submit a Prayer Request</Text>

        <View style={styles.inputRow}>
          <View style={[styles.inputField, { flex: 1 }]}>
            <Text style={styles.label}>Your Name</Text>
            <TextInput
              style={styles.input}
              placeholder="First name or Anonymous"
              value={name}
              onChangeText={setName}
              placeholderTextColor="#ccc"
            />
          </View>
          <View style={[styles.inputField, { flex: 1 }]}>
            <Text style={styles.label}>Category</Text>
            <View style={styles.picker}>
              <Picker selectedValue={category} onValueChange={setCategory}>
                {categories.map((cat) => (
                  <Picker.Item key={cat} label={cat} value={cat} />
                ))}
              </Picker>
            </View>
          </View>
        </View>

        <View style={styles.inputField}>
          <Text style={styles.label}>Prayer Request</Text>
          <TextInput
            style={[styles.input, styles.textarea]}
            placeholder="Share your request…"
            value={prayerText}
            onChangeText={setPrayerText}
            multiline
            numberOfLines={4}
            placeholderTextColor="#ccc"
            textAlignVertical="top"
          />
        </View>

        <TouchableOpacity style={styles.submitBtn} onPress={submitPrayer}>
          <Text style={styles.submitBtnText}>🙏 Add to Prayer Wall</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.prayerList}>
        {prayers.length === 0 ? (
          <Text style={styles.emptyText}>No requests yet — be the first to share.</Text>
        ) : (
          prayers.map((prayer, index) => (
            <View key={index} style={styles.prayerItem}>
              <Text style={styles.prayerIcon}>
                {categoryIcons[prayer.category as keyof typeof categoryIcons] || '🙏'}
              </Text>
              <View style={styles.prayerContent}>
                <Text style={styles.prayerName}>
                  {prayer.name} · {prayer.category}
                </Text>
                <Text style={styles.prayerRequest}>{prayer.request}</Text>
                <Text style={styles.prayerTime}>{prayer.time}</Text>
              </View>
            </View>
          ))
        )}
      </View>

      {toastVisible && <Toast message={toastMessage} visible={toastVisible} />}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
    paddingTop: 20,
  },
  header: {
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  sectionLabel: {
    fontSize: 10,
    fontWeight: '600',
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    color: Colors.violet,
    marginBottom: 8,
  },
  title: {
    fontSize: 28,
    fontWeight: '400',
    color: Colors.ink,
  },
  submitBox: {
    backgroundColor: Colors.blush,
    marginHorizontal: 20,
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
  },
  submitTitle: {
    fontSize: 14,
    fontWeight: '600',
    fontStyle: 'italic',
    color: Colors.ink,
    marginBottom: 12,
  },
  inputRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 12,
  },
  inputField: {
    marginBottom: 12,
  },
  label: {
    fontSize: 9,
    fontWeight: '600',
    letterSpacing: 0.6,
    textTransform: 'uppercase',
    color: Colors.violet,
    marginBottom: 6,
  },
  input: {
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 12,
    fontSize: 13,
    color: Colors.charcoal,
  },
  textarea: {
    minHeight: 80,
    paddingTop: 10,
  },
  picker: {
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    overflow: 'hidden',
  },
  submitBtn: {
    backgroundColor: Colors.violet,
    paddingVertical: 12,
    borderRadius: 25,
    alignItems: 'center',
    marginTop: 12,
  },
  submitBtnText: {
    color: Colors.white,
    fontSize: 12,
    fontWeight: '500',
    letterSpacing: 0.6,
    textTransform: 'uppercase',
  },
  prayerList: {
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
  emptyText: {
    color: '#aaa',
    fontSize: 12,
    fontWeight: '300',
    textAlign: 'center',
    paddingVertical: 40,
  },
  prayerItem: {
    flexDirection: 'row',
    backgroundColor: Colors.mist,
    borderRadius: 10,
    padding: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  prayerIcon: {
    fontSize: 24,
    marginRight: 12,
    marginTop: 2,
  },
  prayerContent: {
    flex: 1,
  },
  prayerName: {
    fontSize: 10,
    fontWeight: '600',
    letterSpacing: 0.6,
    textTransform: 'uppercase',
    color: Colors.violet,
    marginBottom: 4,
  },
  prayerRequest: {
    fontSize: 12,
    fontWeight: '300',
    lineHeight: 18,
    color: Colors.charcoal,
  },
  prayerTime: {
    fontSize: 9,
    color: '#aaa',
    marginTop: 6,
  },
});

export default PrayerWallScreen;