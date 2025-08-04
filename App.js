import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './screens/HomeScreen';
import ProductScreen from './screens/ProductScreen';
import ReportScreen from './screens/ReportScreen';
import ClinicModeScreen from './screens/ClinicModeScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Product" component={ProductScreen} />
        <Stack.Screen name="Report" component={ReportScreen} />
        <Stack.Screen name="ClinicMode" component={ClinicModeScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
