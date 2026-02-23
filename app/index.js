// app/index.js  — Converter Tab
import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  FlatList,
  StyleSheet,
  Dimensions,
  Platform,
  Modal,
  Pressable,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';

import { theme, CATEGORY_COLOR } from '../utils/theme';
import { categories, units, convert } from '../utils/conversions';

const { width } = Dimensions.get('window');
const KEY_W = (width - 32 - 20) / 3;
const NUMPAD = ['7','8','9','4','5','6','1','2','3','.','0','DEL'];

export default function ConverterScreen() {
  const [selectedCat, setSelectedCat]   = useState('length');
  const [fromUnit, setFromUnit]         = useState('m');
  const [toUnit, setToUnit]             = useState('ft');
  const [inputValue, setInputValue]     = useState('');
  const [modalFor, setModalFor]         = useState(null); // 'from' | 'to' | null

 
  const swapScale = useSharedValue(1);

  const color    = CATEGORY_COLOR[selectedCat];
  const catUnits = units[selectedCat];
  const fromObj  = catUnits.find(u => u.id === fromUnit);
  const toObj    = catUnits.find(u => u.id === toUnit);
  const output   = inputValue !== '' ? convert(inputValue, fromUnit, toUnit, selectedCat) : '';

  const selectCategory = useCallback((catId) => {
    setSelectedCat(catId);
    const u = units[catId];
    setFromUnit(u[0].id);
    setToUnit(u[1].id);
    setInputValue('');
  }, []);

  const swapUnits = () => {
    swapScale.value = withSpring(0.82, { duration: 120 }, () => {
      swapScale.value = withSpring(1);
    });
    setFromUnit(toUnit);
    setToUnit(fromUnit);
    if (output !== '') setInputValue(output);
  };

  const handleNumpad = (key) => {
    if (key === 'DEL') {
      setInputValue(prev => prev.slice(0, -1));
    } else if (key === '.' && inputValue.includes('.')) {
      return;
    } else if (key === '.' && inputValue === '') {
      setInputValue('0.');
    } else if (inputValue.length < 15) {
      setInputValue(prev => prev + key);
    }
  };

  const swapStyle = useAnimatedStyle(() => ({
    transform: [{ scale: swapScale.value }],
  }));

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      {/* ── Header ── */}
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>VAI Converter</Text>
          <Text style={styles.subtitle}>UNIT CONVERTER</Text>
        </View>
        <View style={[styles.badge, { backgroundColor: color + '22', borderColor: color + '55' }]}>
          <Text style={[styles.badgeText, { color }]}>
            {categories.find(c => c.id === selectedCat)?.label}
          </Text>
        </View>
      </View>

      {/* ── Category Strip ── */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.catStrip}
        style={{ maxHeight: 46, marginTop: 6 }}
      >
        {categories.map(cat => {
          const active = cat.id === selectedCat;
          const c = CATEGORY_COLOR[cat.id];
          return (
            <TouchableOpacity
              key={cat.id}
              onPress={() => selectCategory(cat.id)}
              activeOpacity={0.75}
              style={[
                styles.catTab,
                active
                  ? { backgroundColor: c + '22', borderColor: c }
                  : { borderColor: theme.colors.border },
              ]}
            >
              <Ionicons
                name={cat.icon}
                size={13}
                color={active ? c : theme.colors.textMuted}
                style={{ marginRight: 4 }}
              />
              <Text style={[styles.catLabel, active && { color: c }]}>{cat.label}</Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* ── Converter Card ── */}
      <View style={styles.card}>
        <LinearGradient
          colors={[color + '14', 'transparent']}
          style={StyleSheet.absoluteFill}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        />

        {/* FROM */}
        <View style={styles.row}>
          <TouchableOpacity
            style={[styles.unitPill, { borderColor: color + '55' }]}
            onPress={() => setModalFor('from')}
            activeOpacity={0.8}
          >
            <Text style={[styles.pillShort, { color }]}>{fromObj?.short}</Text>
            <Text style={styles.pillLabel} numberOfLines={1}>{fromObj?.label}</Text>
            <Ionicons name="chevron-down" size={11} color={theme.colors.textMuted} />
          </TouchableOpacity>
          <View style={styles.valueBox}>
            <Text style={styles.valueTag}>FROM</Text>
            <Text style={styles.valueFrom} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.4}>
              {inputValue || '0'}
            </Text>
          </View>
        </View>

        {/* Divider + Swap */}
        <View style={styles.divRow}>
          <View style={[styles.divLine, { backgroundColor: color + '33' }]} />
          <Animated.View style={swapStyle}>
            <TouchableOpacity
              style={[styles.swapBtn, { borderColor: color + '66' }]}
              onPress={swapUnits}
              activeOpacity={0.8}
            >
              <Ionicons name="swap-vertical" size={16} color={color} />
            </TouchableOpacity>
          </Animated.View>
          <View style={[styles.divLine, { backgroundColor: color + '33' }]} />
        </View>

        {/* TO */}
        <View style={styles.row}>
          <TouchableOpacity
            style={[styles.unitPill, { borderColor: color + '55' }]}
            onPress={() => setModalFor('to')}
            activeOpacity={0.8}
          >
            <Text style={[styles.pillShort, { color }]}>{toObj?.short}</Text>
            <Text style={styles.pillLabel} numberOfLines={1}>{toObj?.label}</Text>
            <Ionicons name="chevron-down" size={11} color={theme.colors.textMuted} />
          </TouchableOpacity>
          <View style={styles.valueBox}>
            <Text style={styles.valueTag}>TO</Text>
            <Text style={[styles.valueTo, { color }]} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.4}>
              {output || '—'}
            </Text>
          </View>
        </View>
      </View>

      {/* ── Numpad ── */}
      <View style={styles.numpad}>
        {NUMPAD.map(key => (
          <TouchableOpacity
            key={key}
            style={[styles.numKey, key === 'DEL' && styles.numKeyAlt]}
            onPress={() => handleNumpad(key)}
            activeOpacity={0.6}
          >
            {key === 'DEL'
              ? <Ionicons name="backspace-outline" size={22} color={theme.colors.text} />
              : <Text style={styles.numKeyText}>{key}</Text>
            }
          </TouchableOpacity>
        ))}
      </View>

      {/* Clear */}
      <TouchableOpacity
        style={[styles.clearBtn, { borderColor: color + '55' }]}
        onPress={() => setInputValue('')}
        activeOpacity={0.75}
      >
        <Text style={[styles.clearText, { color }]}>C L E A R</Text>
      </TouchableOpacity>

      {/* ── Unit Selector Modal ── */}
      <Modal
        visible={!!modalFor}
        transparent
        animationType="slide"
        onRequestClose={() => setModalFor(null)}
        statusBarTranslucent
      >
        <Pressable style={styles.overlay} onPress={() => setModalFor(null)}>
          <Pressable style={styles.sheet} onPress={e => e.stopPropagation()}>
            <View style={styles.handle} />
            <View style={styles.sheetHeader}>
              <Text style={styles.sheetTitle}>
                Select {modalFor === 'from' ? 'From' : 'To'} Unit
              </Text>
              <TouchableOpacity onPress={() => setModalFor(null)}>
                <Ionicons name="close" size={22} color={theme.colors.textMuted} />
              </TouchableOpacity>
            </View>
            <FlatList
              data={catUnits}
              keyExtractor={item => item.id}
              numColumns={2}
              columnWrapperStyle={{ gap: 10 }}
              contentContainerStyle={{ padding: 14, gap: 10 }}
              renderItem={({ item }) => {
                const active = (modalFor === 'from' ? fromUnit : toUnit) === item.id;
                return (
                  <TouchableOpacity
                    style={[
                      styles.optionBtn,
                      active && { borderColor: color, backgroundColor: color + '1A' },
                    ]}
                    onPress={() => {
                      if (modalFor === 'from') setFromUnit(item.id);
                      else setToUnit(item.id);
                      setModalFor(null);
                    }}
                    activeOpacity={0.75}
                  >
                    <Text style={[styles.optShort, active && { color }]}>{item.short}</Text>
                    <Text style={styles.optLabel} numberOfLines={1}>{item.label}</Text>
                  </TouchableOpacity>
                );
              }}
            />
          </Pressable>
        </Pressable>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: theme.colors.bg },

  // Header
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingTop: 8,
    paddingBottom: 4,
  },
  title:    { fontSize: 30, fontWeight: '800', color: theme.colors.text, letterSpacing: -0.8 },
  subtitle: { fontSize: 10, color: theme.colors.textMuted, fontWeight: '700', letterSpacing: 2.5, marginTop: -2 },
  badge: {
    paddingHorizontal: 12, paddingVertical: 6,
    borderRadius: theme.radius.full, borderWidth: 1,
  },
  badgeText: { fontSize: 12, fontWeight: '700' },

  // Category strip
  catStrip: { paddingHorizontal: 16, gap: 8, alignItems: 'center', paddingVertical: 4 },
  catTab: {
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: 12, paddingVertical: 7,
    borderRadius: theme.radius.full, borderWidth: 1,
  },
  catLabel: { fontSize: 12, fontWeight: '600', color: theme.colors.textMuted },

  // Card
  card: {
    marginHorizontal: 14, marginTop: 14,
    borderRadius: theme.radius.lg,
    borderWidth: 1, borderColor: theme.colors.border,
    backgroundColor: theme.colors.bgCard, overflow: 'hidden',
  },
  row: { flexDirection: 'row', alignItems: 'center', padding: 14, gap: 10 },
  unitPill: {
    width: 82, alignItems: 'center', justifyContent: 'center',
    backgroundColor: theme.colors.bgElevated,
    borderRadius: theme.radius.md, borderWidth: 1,
    paddingVertical: 10, paddingHorizontal: 6, gap: 3,
  },
  pillShort: { fontSize: 17, fontWeight: '800', letterSpacing: -0.3 },
  pillLabel: { fontSize: 9, color: theme.colors.textMuted, textAlign: 'center' },
  valueBox:  { flex: 1, alignItems: 'flex-end' },
  valueTag:  { fontSize: 9, fontWeight: '800', color: theme.colors.textDim, letterSpacing: 2, marginBottom: 2 },
  valueFrom: { fontSize: 38, fontWeight: '200', color: theme.colors.text, letterSpacing: -1 },
  valueTo:   { fontSize: 38, fontWeight: '200', letterSpacing: -1 },

  // Divider
  divRow: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 14, gap: 10 },
  divLine: { flex: 1, height: 1 },
  swapBtn: {
    width: 36, height: 36, borderRadius: 18, borderWidth: 1,
    backgroundColor: theme.colors.bgElevated,
    alignItems: 'center', justifyContent: 'center',
  },

  // Numpad
  numpad: { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: 16, marginTop: 14, gap: 10 },
  numKey: {
    width: KEY_W, height: 56, borderRadius: theme.radius.md,
    backgroundColor: theme.colors.bgCard,
    borderWidth: 1, borderColor: theme.colors.border,
    alignItems: 'center', justifyContent: 'center',
  },
  numKeyAlt: { backgroundColor: theme.colors.bgElevated },
  numKeyText: { fontSize: 22, fontWeight: '400', color: theme.colors.text },

  // Clear
  clearBtn: {
    marginHorizontal: 16, marginTop: 10,
    paddingVertical: 14, borderRadius: theme.radius.md,
    borderWidth: 1, backgroundColor: theme.colors.bgCard,
    alignItems: 'center',
  },
  clearText: { fontSize: 13, fontWeight: '800', letterSpacing: 4 },

  // Modal
  overlay: { flex: 1, backgroundColor: '#00000088', justifyContent: 'flex-end' },
  sheet: {
    backgroundColor: theme.colors.bgCard,
    borderTopLeftRadius: 24, borderTopRightRadius: 24,
    borderTopWidth: 1, borderTopColor: theme.colors.border,
    maxHeight: '70%',
    paddingBottom: Platform.OS === 'ios' ? 34 : 16,
  },
  handle: {
    width: 36, height: 4, borderRadius: 2,
    backgroundColor: theme.colors.border,
    alignSelf: 'center', marginTop: 10, marginBottom: 4,
  },
  sheetHeader: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 20, paddingVertical: 14,
    borderBottomWidth: 1, borderBottomColor: theme.colors.border,
  },
  sheetTitle: { fontSize: 16, fontWeight: '700', color: theme.colors.text },
  optionBtn: {
    flex: 1, padding: 12, borderRadius: theme.radius.md,
    borderWidth: 1, borderColor: theme.colors.borderLight,
    backgroundColor: theme.colors.bgElevated, alignItems: 'center',
  },
  optShort: { fontSize: 16, fontWeight: '700', color: theme.colors.text },
  optLabel: { fontSize: 10, color: theme.colors.textMuted, marginTop: 3, textAlign: 'center' },
});
