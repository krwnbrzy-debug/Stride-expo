import { useState, useCallback } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, StatusBar, SafeAreaView } from 'react-native';
import { ORANGE, CARD, BORDER, TEXT, MUTED, BG } from './src/lib/theme.js';
import FeedScreen from './src/screens/FeedScreen.js';
import RecordScreen from './src/screens/RecordScreen.js';
import DetailScreen from './src/screens/DetailScreen.js';
import StatsScreen from './src/screens/StatsScreen.js';
import SettingsScreen from './src/screens/SettingsScreen.js';

export default function App() {
  const [tab, setTab] = useState('feed');
  const [screen, setScreen] = useState('tabs'); // tabs | record | detail
  const [detailId, setDetailId] = useState(null);
  const [reloadKey, setReloadKey] = useState(0);

  const reload = useCallback(() => setReloadKey((k) => k + 1), []);

  let body;
  if (screen === 'record') {
    body = <RecordScreen onSaved={(id) => { reload(); setDetailId(id); setScreen('detail'); }} onCancel={() => setScreen('tabs')} />;
  } else if (screen === 'detail' && detailId) {
    body = <DetailScreen id={detailId} onBack={() => { setScreen('tabs'); reload(); }} onChanged={reload} />;
  } else {
    body =
      tab === 'stats' ? <StatsScreen reloadKey={reloadKey} /> :
      tab === 'settings' ? <SettingsScreen onChanged={reload} /> :
      <FeedScreen reloadKey={reloadKey} onOpen={(id) => { setDetailId(id); setScreen('detail'); }} onRecord={() => setScreen('record')} />;
  }

  const showTabs = screen === 'tabs';

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={BG} />
      <View style={styles.main}>{body}</View>
      {showTabs && (
        <View style={styles.nav}>
          <Tab label="Feed" icon="🏠" active={tab === 'feed'} onPress={() => setTab('feed')} />
          <Tab label="Stats" icon="📊" active={tab === 'stats'} onPress={() => setTab('stats')} />
          <TouchableOpacity style={styles.recordBtn} onPress={() => setScreen('record')}><Text style={styles.recordIcon}>＋</Text></TouchableOpacity>
          <Tab label="Profile" icon="👤" active={tab === 'settings'} onPress={() => setTab('settings')} />
        </View>
      )}
    </SafeAreaView>
  );
}

function Tab({ label, icon, active, onPress }) {
  return (
    <TouchableOpacity style={styles.tab} onPress={onPress}>
      <Text style={{ fontSize: 20 }}>{icon}</Text>
      <Text style={[styles.tabLabel, active && { color: ORANGE }]}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: BG },
  main: { flex: 1 },
  nav: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around', height: 64, borderTopWidth: 1, borderTopColor: BORDER, backgroundColor: CARD, paddingBottom: 6 },
  tab: { alignItems: 'center', gap: 2, padding: 6, flex: 1 },
  tabLabel: { fontSize: 11, color: MUTED },
  recordBtn: { width: 54, height: 54, borderRadius: 27, backgroundColor: ORANGE, alignItems: 'center', justifyContent: 'center', marginTop: -20 },
  recordIcon: { color: '#fff', fontSize: 28, fontWeight: '700' },
});
