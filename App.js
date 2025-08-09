import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Users from './Users';
import UserDetail from './UserDetail';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer >
      <Stack.Navigator screenOptions={{
        headerShown:false,
        
      }}>
        <Stack.Screen name="Users" component={Users} />
        <Stack.Screen name="UserDetail" component={UserDetail}  />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
