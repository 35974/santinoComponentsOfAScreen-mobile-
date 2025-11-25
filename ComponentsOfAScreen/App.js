import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  return ( 
  <>
    <View style={styles.container}>
      <Text style={{ color: 'cyan'}}>navbar</Text>
      <StatusBar style="auto" />
    </View> 
<View style={styles.container2}>
      <Text style={{ color: 'yellow'}}>images</Text>
      <StatusBar style="auto" />
    </View>
    <View style={styles.container3}>
      <Text style={{ color: 'red'}}>section2</Text>
      <StatusBar style="auto" />
    </View>
    <View style={styles.container4}>
      <Text style={{ color: 'brown'}}>footer</Text>
      <StatusBar style="auto" />
    </View>
    </>
  );
   
}

const styles = StyleSheet.create({
  container: {
    flex: .31,
    backgroundColor: '#3a2525ff',
    alignItems: 'center',
    justifyContent: 'center',
  },
    container2: {
    flex: 2.1,
    backgroundColor: '#d11010ff',
    alignItems: 'center',
    justifyContent: 'center',
  },
    container3: {
    flex: 1.7,
    backgroundColor: '#cfc316ff',
    alignItems: 'center',
    justifyContent: 'center',
  },
    container4: {
    flex: .44,
    backgroundColor: '#02b7ffff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
