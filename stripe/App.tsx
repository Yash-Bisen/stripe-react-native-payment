import React from 'react';
import { StatusBar, useColorScheme } from 'react-native';
import { StripeProvider } from '@stripe/stripe-react-native';
import PaymentScreen from './PaymentScreen';

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <StripeProvider
      publishableKey="pk_test_51T5V02KN87kYo0mTe7ijDXZFVwjF4nXedWmEht4asNLKk4frXTadeA7V00ShCDTDIa" // changed
    >
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <PaymentScreen />
    </StripeProvider>
  );
}

export default App;