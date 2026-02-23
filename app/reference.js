// app/reference.js — Reference Tab
import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { theme, CATEGORY_COLOR } from '../utils/theme';

const sections = [
  {
    id: 'length', title: 'Length', icon: 'resize-outline',
    items: [
      { label: '1 mile',          val: '= 1.60934 km'   },
      { label: '1 foot',          val: '= 0.3048 m'     },
      { label: '1 inch',          val: '= 2.54 cm'      },
      { label: '1 yard',          val: '= 91.44 cm'     },
      { label: '1 nautical mile', val: '= 1.852 km'     },
    ],
  },
  {
    id: 'weight', title: 'Weight', icon: 'barbell-outline',
    items: [
      { label: '1 pound',      val: '= 453.592 g'  },
      { label: '1 ounce',      val: '= 28.3495 g'  },
      { label: '1 stone',      val: '= 6.35029 kg' },
      { label: '1 metric ton', val: '= 1,000 kg'   },
      { label: '1 short ton',  val: '= 907.185 kg' },
    ],
  },
  {
    id: 'temperature', title: 'Temperature', icon: 'thermometer-outline',
    items: [
      { label: 'Water freezes',    val: '0°C = 32°F'       },
      { label: 'Water boils',      val: '100°C = 212°F'    },
      { label: 'Body temperature', val: '37°C = 98.6°F'    },
      { label: 'Absolute zero',    val: '−273.15°C = 0 K'  },
      { label: 'Room temperature', val: '≈ 21°C = 70°F'    },
    ],
  },
  {
    id: 'speed', title: 'Speed', icon: 'speedometer-outline',
    items: [
      { label: 'Speed of light', val: '≈ 299,792 km/s' },
      { label: 'Speed of sound', val: '≈ 343 m/s'      },
      { label: '1 knot',         val: '= 1.852 km/h'   },
      { label: '100 km/h',       val: '≈ 62.14 mph'    },
      { label: '1 Mach',         val: '≈ 1,235 km/h'   },
    ],
  },
  {
    id: 'volume', title: 'Volume', icon: 'beaker-outline',
    items: [
      { label: '1 gallon (US)', val: '= 3.78541 L'  },
      { label: '1 cup',         val: '= 236.588 mL' },
      { label: '1 pint',        val: '= 473.176 mL' },
      { label: '1 tablespoon',  val: '= 14.787 mL'  },
      { label: '1 fl. oz',      val: '= 29.574 mL'  },
    ],
  },
  {
    id: 'data', title: 'Data', icon: 'server-outline',
    items: [
      { label: '1 Byte',  val: '= 8 bits'      },
      { label: '1 KB',    val: '= 1,000 bytes' },
      { label: '1 KiB',   val: '= 1,024 bytes' },
      { label: '1 GB',    val: '= 1,000 MB'    },
      { label: '1 GiB',   val: '= 1,024 MiB'  },
    ],
  },
  {
    id: 'time', title: 'Time', icon: 'time-outline',
    items: [
      { label: '1 minute', val: '= 60 seconds'     },
      { label: '1 hour',   val: '= 3,600 seconds'  },
      { label: '1 day',    val: '= 86,400 seconds' },
      { label: '1 week',   val: '= 7 days'         },
      { label: '1 year',   val: '≈ 365.25 days'    },
    ],
  },
  {
    id: 'area', title: 'Area', icon: 'square-outline',
    items: [
      { label: '1 acre',     val: '= 4,046.86 m²'  },
      { label: '1 hectare',  val: '= 10,000 m²'    },
      { label: '1 sq. mile', val: '= 2.58999 km²'  },
      { label: '1 sq. foot', val: '= 929.030 cm²'  },
      { label: '1 sq. inch', val: '= 6.4516 cm²'   },
    ],
  },
];

export default function ReferenceScreen() {
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>Reference</Text>
        <Text style={styles.subtitle}>QUICK CONVERSION FACTS</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {sections.map(sec => {
          const color = CATEGORY_COLOR[sec.id];
          return (
            <View key={sec.id} style={styles.section}>
              <View style={styles.secHead}>
                <Ionicons name={sec.icon} size={13} color={color} />
                <Text style={[styles.secTitle, { color }]}>{sec.title.toUpperCase()}</Text>
              </View>
              <View style={[styles.card, { borderColor: color + '30' }]}>
                {sec.items.map((item, i) => (
                  <View
                    key={i}
                    style={[styles.factRow, i < sec.items.length - 1 && styles.factBorder]}
                  >
                    <Text style={styles.factLabel}>{item.label}</Text>
                    <Text style={[styles.factVal, { color }]}>{item.val}</Text>
                  </View>
                ))}
              </View>
            </View>
          );
        })}
        <View style={{ height: 32 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:     { flex: 1, backgroundColor: theme.colors.bg },
  header:   { paddingHorizontal: 24, paddingTop: 8, paddingBottom: 10 },
  title:    { fontSize: 30, fontWeight: '800', color: theme.colors.text, letterSpacing: -0.8 },
  subtitle: { fontSize: 10, color: theme.colors.textMuted, fontWeight: '700', letterSpacing: 2.5, marginTop: -2 },
  scroll:   { paddingHorizontal: 14, paddingTop: 4 },
  section:  { marginBottom: 20 },
  secHead: {
    flexDirection: 'row', alignItems: 'center',
    gap: 6, marginBottom: 8, paddingLeft: 4,
  },
  secTitle: { fontSize: 11, fontWeight: '800', letterSpacing: 2 },
  card: {
    backgroundColor: theme.colors.bgCard,
    borderRadius: 16, borderWidth: 1, overflow: 'hidden',
  },
  factRow: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: 16, paddingVertical: 13,
  },
  factBorder:  { borderBottomWidth: 1, borderBottomColor: theme.colors.border },
  factLabel:   { fontSize: 14, color: theme.colors.text, fontWeight: '400' },
  factVal:     { fontSize: 13, fontWeight: '700', letterSpacing: -0.3 },
});
