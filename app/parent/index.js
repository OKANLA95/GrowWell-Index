// app/parent/index.js
import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, ActivityIndicator } from 'react-native';
import { getDocs, collection } from 'firebase/firestore';
import { VictoryPie } from 'victory'; // ✅ Use web version
import { db } from '../../firebase'; // ✅ Ensure this file exists and is correctly exporting `db`

export default function ParentDashboard() {
  const [scans, setScans] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchScans = async () => {
      try {
        const snapshot = await getDocs(collection(db, 'scans'));
        const data = snapshot.docs.map(doc => doc.data());
        setScans(data);
      } catch (error) {
        console.error('Error fetching scan data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchScans();
  }, []);

  const getColorCounts = () => {
    const counts = { Safe: 0, Caution: 0, Avoid: 0 };
    scans.forEach(({ advice }) => {
      if (advice === 'safe') counts.Safe += 1;
      else if (advice === 'caution') counts.Caution += 1;
      else if (advice === 'avoid') counts.Avoid += 1;
    });
    return Object.entries(counts)
      .filter(([_, value]) => value > 0)
      .map(([x, y]) => ({ x, y }));
  };

  if (loading) {
    return <ActivityIndicator size="large" style={{ marginTop: 50 }} />;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>👨‍👩‍👧 Parent Dashboard</Text>

      {scans.length > 0 ? (
        <>
          <VictoryPie
            data={getColorCounts()}
            colorScale={['#4CAF50', '#FFC107', '#F44336']}
            width={320}
            height={320}
            labels={({ datum }) => `${datum.x}: ${datum.y}`}
          />
          <Text style={styles.subheader}>📋 Scan History</Text>
          <FlatList
            data={scans}
            keyExtractor={(_, index) => index.toString()}
            renderItem={({ item }) => (
              <View style={styles.card}>
                <Text style={styles.product}>{item.productName}</Text>
                <Text style={styles.advice}>Advice: {item.advice}</Text>
                <Text style={styles.date}>
                  Date: {new Date(item.timestamp?.toDate?.() || Date.now()).toLocaleString()}
                </Text>
              </View>
            )}
          />
        </>
      ) : (
        <Text>No scan data available.</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#F9F9F9' },
  header: { fontSize: 24, fontWeight: 'bold', marginBottom: 16 },
  subheader: { fontSize: 18, fontWeight: '600', marginVertical: 12 },
  card: {
    backgroundColor: '#fff',
    padding: 12,
    marginBottom: 10,
    borderRadius: 10,
    elevation: 2,
  },
  product: { fontWeight: 'bold', fontSize: 16 },
  advice: { color: '#444' },
  date: { color: '#888', fontSize: 12 },
});
