import React from 'react';
import {
  createNativeStackNavigator,
  NativeStackNavigationProp,
} from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';
import AirtimeScreen from '../screens/AirtimeScreen';
import BillsScreen from '../screens/BillsScreen';
import CardsScreen from '../screens/CardsScreen';
import DataScreen from '../screens/DataScreen';
import LoansScreen from '../screens/LoansScreen';
import QrPayScreen from '../screens/QrPayScreen';
import TransferScreen from '../screens/TransferScreen';
import HomeScreen from '../screens/HomeScreen';

export type RootStackParamList = {
  Home: undefined;
  Airtime: undefined;
  Bills: undefined;
  Cards: undefined;
  Data: undefined;
  Loans: undefined;
  QrPay: undefined;
  Transfer: undefined;
};

export type NavigationProps = NativeStackNavigationProp<RootStackParamList>;

const Stack = createNativeStackNavigator();

const RootNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{ headerShown: false }}
      >
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Airtime" component={AirtimeScreen} />
        <Stack.Screen name="Bills" component={BillsScreen} />
        <Stack.Screen name="Cards" component={CardsScreen} />
        <Stack.Screen name="Data" component={DataScreen} />
        <Stack.Screen name="Loans" component={LoansScreen} />
        <Stack.Screen name="QrPay" component={QrPayScreen} />
        <Stack.Screen name="Transfer" component={TransferScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default RootNavigator;
