import { StyleSheet } from "react-native";
import { Collapsible } from "@/components/Collapsible";
import ParallaxScrollView from "@/components/ParallaxScrollView";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { IconSymbol } from "@/components/ui/IconSymbol";

export default function TabTwoScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: "#D0D0D0", dark: "#353636" }}
      headerImage={
        <IconSymbol
          size={310}
          color="#808080"
          name="chevron.left.forwardslash.chevron.right"
          style={styles.headerImage}
        />
      }
    >
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">About Memory Vault</ThemedText>
      </ThemedView>

      <ThemedText style={styles.subtitle}>
        Transform your password into a secure BIP39 mnemonic phrase for cryptocurrency wallet recovery.
      </ThemedText>

      <Collapsible title="🔐 What is Memory Vault?">
        <ThemedText>
          Memory Vault is a secure tool that converts your password into a BIP39 mnemonic phrase.
          Instead of storing your crypto wallet's seed phrase, you only need to remember your password.
          {'\n\n'}
          The app uses the formula:{'\n'}
          <ThemedText style={styles.formula}>Mnemonic = BIP39(SHA256(Password))</ThemedText>
        </ThemedText>
      </Collapsible>

      <Collapsible title="✨ How does it work?">
        <ThemedText>
          1. Enter a strong, memorable password{'\n'}
          2. Click "Generate Mnemonic" to create your seed phrase{'\n'}
          3. View your 24-word mnemonic phrase in a grid{'\n'}
          4. Copy the phrase or scan the QR code to import it into your wallet{'\n'}
          5. Never store the mnemonic - just remember your password!
        </ThemedText>
      </Collapsible>

      <Collapsible title="🛡️ Security Features">
        <ThemedText>
          • 100% offline - no internet connection required{'\n'}
          • No data storage - everything stays on your device{'\n'}
          • Deterministic generation - same password always produces the same mnemonic{'\n'}
          • SHA256 hashing ensures strong entropy{'\n'}
          • Compatible with all BIP39-compliant wallets
        </ThemedText>
      </Collapsible>

      <Collapsible title="⚠️ Important Warning">
        <ThemedText style={styles.warning}>
          Choose a STRONG password! Your cryptocurrency security depends on it. Use a long, unique password with mixed characters that only you know. Never share your password or mnemonic phrase with anyone.
        </ThemedText>
      </Collapsible>

      <Collapsible title="💻 Open Source">
        <ThemedText>
          Memory Vault is fully open-source and auditable.{'\n\n'}
          GitHub: github.com/atshelchin/memory-vault{'\n\n'}
          Anyone can review, verify, and contribute to the code. This transparency ensures the app does exactly what it claims - nothing more, nothing less.
        </ThemedText>
      </Collapsible>

      <Collapsible title="👨‍💻 Developer">
        <ThemedText>
          Created by Shelchin{'\n'}
          A privacy-focused developer committed to building secure, transparent tools for cryptocurrency users.
        </ThemedText>
      </Collapsible>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  headerImage: {
    color: "#808080",
    bottom: -90,
    left: -35,
    position: "absolute",
  },
  titleContainer: {
    flexDirection: "row",
    gap: 8,
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 16,
    opacity: 0.8,
  },
  formula: {
    fontFamily: "monospace",
    fontWeight: "bold",
  },
  warning: {
    color: "#ff6b6b",
    fontWeight: "600",
  },
});
