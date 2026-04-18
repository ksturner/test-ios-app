import { StatusBar } from "expo-status-bar";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

const apiBaseUrl = process.env.EXPO_PUBLIC_API_BASE_URL;

type HealthCheckResponse = {
  ok: boolean;
  service: string;
  timestamp: string;
};

export default function App() {
  const [lastAttemptAt, setLastAttemptAt] = useState<string | null>(null);
  const [lastResultAt, setLastResultAt] = useState<string | null>(null);
  const [result, setResult] = useState<string>(
    apiBaseUrl
      ? "Waiting to run health check."
      : "Set EXPO_PUBLIC_API_BASE_URL before starting Expo.",
  );
  const [isLoading, setIsLoading] = useState(false);

  async function runHealthCheck() {
    if (!apiBaseUrl) {
      setResult("Missing EXPO_PUBLIC_API_BASE_URL.");
      return;
    }

    const attemptAt = new Date();
    setLastAttemptAt(attemptAt.toISOString());
    setIsLoading(true);

    try {
      const response = await fetch(`${apiBaseUrl}/health`);
      const data = (await response.json()) as HealthCheckResponse;

      setLastResultAt(new Date().toISOString());
      setResult(
        `HTTP ${response.status} | ok=${String(data.ok)} | service=${data.service} | serverTime=${data.timestamp}`,
      );
    } catch (error) {
      setLastResultAt(new Date().toISOString());
      setResult(
        error instanceof Error ? error.message : "Unknown network error",
      );
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    void runHealthCheck();
  }, []);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.card}>
        <Text style={styles.eyebrow}>Expo iOS app</Text>
        <Text style={styles.title}>Hello World</Text>
        <Text style={styles.subtitle}>test-ios-app</Text>
        <Text style={styles.label}>API base URL</Text>
        <Text style={styles.value}>{apiBaseUrl ?? "Not configured"}</Text>
        <Text style={styles.label}>Last attempt</Text>
        <Text style={styles.value}>{formatTimestamp(lastAttemptAt)}</Text>
        <Text style={styles.label}>Last result</Text>
        <Text style={styles.value}>{formatTimestamp(lastResultAt)}</Text>
        <Text style={styles.label}>Health check result</Text>
        <Text style={styles.value}>{result}</Text>
        <Pressable
          onPress={() => {
            void runHealthCheck();
          }}
          style={({ pressed }) => [
            styles.button,
            pressed ? styles.buttonPressed : null,
          ]}
        >
          {isLoading ? (
            <ActivityIndicator color="#ffffff" />
          ) : (
            <Text style={styles.buttonText}>Run Health Check</Text>
          )}
        </Pressable>
      </View>
      <StatusBar style="auto" />
    </ScrollView>
  );
}

function formatTimestamp(value: string | null) {
  if (!value) {
    return "Not yet";
  }

  return new Date(value).toLocaleString();
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8fafc",
    alignItems: "stretch",
    justifyContent: "center",
    padding: 24,
  },
  card: {
    borderRadius: 24,
    backgroundColor: "#ffffff",
    padding: 24,
    gap: 10,
    shadowColor: "#0f172a",
    shadowOpacity: 0.08,
    shadowRadius: 18,
    shadowOffset: {
      width: 0,
      height: 10,
    },
    elevation: 4,
  },
  eyebrow: {
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 1.5,
    textTransform: "uppercase",
    color: "#2563eb",
  },
  title: {
    fontSize: 32,
    fontWeight: "700",
    color: "#0f172a",
  },
  subtitle: {
    fontSize: 18,
    color: "#475569",
  },
  label: {
    marginTop: 8,
    fontSize: 13,
    fontWeight: "700",
    color: "#334155",
    textTransform: "uppercase",
  },
  value: {
    fontSize: 15,
    lineHeight: 22,
    color: "#0f172a",
  },
  button: {
    marginTop: 12,
    minHeight: 52,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 14,
    backgroundColor: "#2563eb",
  },
  buttonPressed: {
    opacity: 0.9,
  },
  buttonText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "700",
  },
});
