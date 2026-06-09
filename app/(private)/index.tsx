import { Redirect } from 'expo-router';

export default function PrivateIndexPage() {
  return <Redirect href="/(private)/notes" />;
}
