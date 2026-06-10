import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { Colors } from '../constants/colors';
import { announcements } from '../constants/data';

const EventsScreen = () => {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.sectionLabel}>What's Coming Up</Text>
        <Text style={styles.title}>Events & Announcements</Text>
      </View>

      <View style={styles.cardsContainer}>
        {announcements.map((announcement, index) => (
          <TouchableOpacity key={index} style={styles.card} activeOpacity={0.7}>
            <View style={styles.cardContent}>
              <View style={styles.iconContainer}>
                <MaterialCommunityIcons name="calendar-check" size={24} color={Colors.violet} />
              </View>
              <View style={styles.textContent}>
                <Text style={styles.date}>{announcement.date}</Text>
                <Text style={styles.eventTitle}>{announcement.title}</Text>
                <Text style={styles.eventBody}>{announcement.body}</Text>
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.blush,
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
  cardsContainer: {
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
  card: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    marginBottom: 15,
    overflow: 'hidden',
    borderLeftWidth: 3,
    borderLeftColor: Colors.violet,
    shadowColor: Colors.violet,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  cardContent: {
    flexDirection: 'row',
    padding: 16,
  },
  iconContainer: {
    marginRight: 15,
    justifyContent: 'center',
  },
  textContent: {
    flex: 1,
  },
  date: {
    fontSize: 9,
    fontWeight: '600',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    color: Colors.rose,
    marginBottom: 4,
  },
  eventTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.ink,
    marginBottom: 6,
  },
  eventBody: {
    fontSize: 12,
    fontWeight: '300',
    lineHeight: 18,
    color: Colors.mediumGray,
  },
});

export default EventsScreen;