import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import styles from '../../css/style';

export default function Contato() {
  return (
    <View style={styles.container}>
      <Text>Contato</Text>
      <StatusBar style="auto" />
    </View>
  );
}