import React from 'react';
import { View, Text, Button, Alert } from 'react-native';
import { useSpotifyAuth, setRestTrack, setSetTrack } from '../spotify';

export default function SettingsScreen() {
  const { status, authorize } = useSpotifyAuth();

  return (
    <View style={{ padding: 16, gap: 8 }}>
      <Text style={{ fontSize: 20, fontWeight: 'bold' }}>Spotify</Text>
      <Text>Status: {status}</Text>
      <Button title="Connect Spotify" onPress={authorize} />
      <Button title="Pick Rest Track (ID)" onPress={() => {
        const id = prompt('Enter Spotify Track ID for REST:');
        if (id) setRestTrack(id);
      }} />
      <Button title="Pick Set Track (ID)" onPress={() => {
        const id = prompt('Enter Spotify Track ID for SET:');
        if (id) setSetTrack(id);
      }} />
      <Text style={{ marginTop: 16 }}>
        Tip: Get a track ID from the Spotify app (Share → Copy link) and extract the ID after /track/.
      </Text>
    </View>
  );
}