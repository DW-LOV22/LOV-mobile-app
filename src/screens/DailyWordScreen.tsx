import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, RefreshControl } from 'react-native';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { Colors } from '../constants/colors';
import { scriptures, prayers } from '../constants/data';

const DailyWordScreen = () => {
  const [currentScripture, setCurrentScripture] = useState(scriptures[0]);
  const [currentPrayer, setCurrentPrayer] = useState(prayers[0]);
  const [refreshing, setRefreshing] = useState(false);
  const [today, setToday] = useState('');

  useEffect(() => {
    const date = new Date();
    const options: Intl.DateTimeFormatOptions = { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' };
    setToday(date.toLocaleDateString('en-US', options));
    loadDaily();
  }, []);

  const loadDaily = () => {
    const randomScripture = scriptures[Math.floor(Math.random() * scriptures.length)];
    const randomPrayer = prayers[Math.floor(Math.random() * prayers.length)];
    setCurrentScripture(randomScripture);
    setCurrentPrayer(randomPrayer);
  };

  const onRefresh = () => {
    setRefreshing(true);
    loadDaily();
    setTimeout(() => setRefreshing(false), 500);
  };

  return (
    <ScrollView style={styles.container} refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={Colors.violet} />}>
      <View style={styles.header}>
        <Text style={styles.sectionLabel}>Daily Nourishment</Text>
        <Text style={styles.title}>Scripture & Prayer</Text>
        <Text style={styles.dateText}>{today}</Text>
      </View>

      <View style={styles.cardsContainer}>
        <View style={[styles.card, styles.scriptureCard]}>
          <View style={styles.cardHeader}>
            <View style={styles.cardHeaderLine} />
            <Text style={styles.cardLabel}>Scripture of the Day</Text>
          </View>
          <Text style={styles.verse}>"{currentScripture.verse}"</Text>
          <Text style={styles.reference}>— {currentScripture.ref}</Text>
        </View>

        <View style={[styles.card, styles.prayerCard]}>
          <View style={styles.cardHeader}>
            <View style={styles.cardHeaderLine} />
            <Text style={styles.cardLabel}>Prayer of the Day</Text>
          </View>
          <Text style={styles.prayerText}>{currentPrayer}</Text>
          <TouchableOpacity style={styles.refreshBtn} onPress={loadDaily}>
            <MaterialCommunityIcons name="refresh" size={14} color={Colors.violet} />
            <Text style={styles.refreshBtnText}>New Verse</Text>
          </TouchableOpacity>
        </View>
      </View>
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
    marginBottom: 12,
  },
  dateText: {
    fontSize: 11,
    fontWeight: '500',
    letterSpacing: 0.8,
    color: Colors.charcoal,
    textTransform: 'uppercase',
    backgroundColor: Colors.blush,
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
    alignSelf: 'flex-start',
  },
  cardsContainer: {
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
  card: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: 20,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  scriptureCard: {
    borderLeftWidth: 3,
    borderLeftColor: Colors.violet,
  },
  prayerCard: {
    borderLeftWidth: 3,
    borderLeftColor: Colors.rose,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  cardHeaderLine: {
    width: 16,
    height: 2,
    backgroundColor: Colors.violetLight,
    marginRight: 10,
  },
  cardLabel: {
    fontSize: 9,
    fontWeight: '600',
    letterSpacing: 1,
    textTransform: 'uppercase',
    color: Colors.violetLight,
  },
  verse: {
    fontSize: 16,
    fontWeight: '300',
    fontStyle: 'italic',
    lineHeight: 24,
    color: Colors.ink,
    marginBottom: 10,
  },
  reference: {
    fontSize: 10,
    fontWeight: '600',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    color: Colors.violet,
  },
  prayerText: {
    fontSize: 13,
    fontWeight: '300',
    lineHeight: 20,
    color: Colors.darkGray,
  },
  refreshBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 15,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 20,
    alignSelf: 'flex-start',
  },
  refreshBtnText: {
    fontSize: 10,
    fontWeight: '500',
    letterSpacing: 0.6,
    textTransform: 'uppercase',
    color: Colors.violet,
    marginLeft: 6,
  },
});

export default DailyWordScreen;