import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { UserSchema, type User } from '@repo/schemas';

export default function App() {
  // Example usage of shared schema
  const exampleUser: User = {
    id: '123e4567-e89b-12d3-a456-426614174000',
    name: 'John Doe',
    email: 'john@example.com',
    role: 'cashier',
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  // Validate the user data
  const validationResult = UserSchema.safeParse(exampleUser);

  return (
    <View style={styles.container}>
      <Text>POS App with Shared Schemas!</Text>
      <Text>
        User validation: {validationResult.success ? '✅ Valid' : '❌ Invalid'}
      </Text>
      <Text>
        User: {exampleUser.name} ({exampleUser.role})
      </Text>
      <StatusBar style='auto' />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
