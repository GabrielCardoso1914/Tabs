import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import styles from '../css/style';
import { Link } from 'expo-router';

export default function App() {
  return (
    <View style={styles.container}>
      <Text>Seja bem-vindo!</Text>
      <Link href="/contato"></Link>
      <StatusBar style="auto" />
    </View>
  );
}
