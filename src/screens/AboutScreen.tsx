import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Colors } from '../constants/colors';

const AboutScreen = () => {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.sectionLabel}>Our Story</Text>
        <Text style={styles.title}>Who We Are</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.monogram}>
          <Text style={styles.monogramText}>LOV</Text>
        </View>

        <Text style={styles.body}>
          Ladies of the Valley is a women's Bible study community founded in 2026 with a simple calling: gather, dig into the Word, and walk each other through every season of life — the mountain tops and the valleys alike.
        </Text>

        <Text style={styles.body}>
          We meet weekly to study Scripture together, pray over one another, and grow in the kind of faith that holds up under pressure. Whether you've been walking with God for decades or you're just finding your footing, there is a seat here for you.
        </Text>

        <View style={styles.verse}>
          <Text style={styles.verseText}>
            "Even though I walk through the darkest valley, I will fear no evil, for you are with me."
          </Text>
          <Text style={styles.verseRef}>— Psalm 23:4 (NIV)</Text>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.ink,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 20,
    marginBottom: 30,
  },
  sectionLabel: {
    fontSize: 10,
    fontWeight: '600',
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    color: Colors.violetLight,
    marginBottom: 8,
  },
  title: {
    fontSize: 28,
    fontWeight: '400',
    color: Colors.white,
  },
  content: {
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
  monogram: {
    marginBottom: 30,
  },
  monogramText: {
    fontSize: 56,
    fontWeight: '600',
    color: Colors.violet,
    opacity: 0.6,
  },
  body: {
    fontSize: 14,
    fontWeight: '300',
    lineHeight: 22,
    color: 'rgba(255,255,255,.75)',
    marginBottom: 16,
  },
  verse: {
    marginTop: 20,
    paddingVertical: 16,
    paddingHorizontal: 12,
    borderLeftWidth: 3,
    borderLeftColor: Colors.violet,
  },
  verseText: {
    fontSize: 15,
    fontWeight: '300',
    fontStyle: 'italic',
    lineHeight: 22,
    color: 'rgba(255,255,255,.9)',
    marginBottom: 10,
  },
  verseRef: {
    fontSize: 9,
    fontWeight: '600',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    color: Colors.violetLight,
  },
});

export default AboutScreen;