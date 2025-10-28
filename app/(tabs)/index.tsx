import React from "react";
import { StyleSheet } from "react-native";
import { HelloWave } from "@/components/HelloWave";
import ParallaxScrollView from "@/components/ParallaxScrollView";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { Card } from "@/components/ui/card";
import { Box } from "@/components/ui/box";
import NetInfo from "@react-native-community/netinfo";

import { Textarea, TextareaInput } from "@/components/ui/textarea";
import {
  FormControl,
  FormControlLabel,
  FormControlLabelText,
} from "@/components/ui/form-control";
import { Badge, BadgeText } from "@/components/ui/badge";
import { Grid, GridItem } from "@/components/ui/grid";
import { Button, ButtonText } from "@/components/ui/button";
import { sha256 } from "@noble/hashes/sha2";
import * as bip39 from "@scure/bip39";
import { wordlist } from "@scure/bip39/wordlists/english";
import { CopyButton } from "@/components/CopyButton";
import QRCode from "react-native-qrcode-svg";

export default function HomeScreen() {
  const [password, setPassword] = React.useState("");
  const [confirmedPassword, setConfirmedPassword] = React.useState("");
  const [isOnline, setIsOnline] = React.useState(false);

  React.useEffect(() => {
    const unsubscribe = NetInfo.addEventListener(state => {
      setIsOnline(state.isConnected ?? false);
    });

    return () => unsubscribe();
  }, []);

  const mnemonic = React.useMemo(() => {
    if (confirmedPassword.length === 0) {
      return "";
    } else {
      return bip39.entropyToMnemonic(sha256(confirmedPassword.trim()), wordlist);
    }
  }, [confirmedPassword]);

  const handleGenerate = () => {
    setConfirmedPassword(password);
  };

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: "#A1CEDC", dark: "#1D3D47" }}
    >
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">Memory Vault</ThemedText>
        <HelloWave />
      </ThemedView>
      <ThemedView style={styles.cardContainer}>
        <ThemedText>Password to BIP39 Mnemonic Generator</ThemedText>
      </ThemedView>

      {isOnline && (
        <ThemedView style={styles.cardContainer}>
          <Card className="p-4 rounded-lg bg-red-100 border-red-500">
            <ThemedText style={styles.warningText}>
              ⚠️ SECURITY WARNING
            </ThemedText>
            <ThemedText style={styles.warningMessage}>
              Your device is currently ONLINE. For maximum security, please disconnect from all networks (WiFi, cellular data) before generating your mnemonic phrase.
            </ThemedText>
            <ThemedText style={styles.warningNote}>
              This is a cold wallet app designed to work completely offline.
            </ThemedText>
          </Card>
        </ThemedView>
      )}
      <ThemedView style={styles.cardContainer}>
        <Card variant="elevated" className="p-0 rounded-lg">
          <FormControl size="sm" className="w-full">
            <FormControlLabel>
              <FormControlLabelText>Password</FormControlLabelText>
            </FormControlLabel>
            <Textarea>
              <TextareaInput
                value={password}
                onChangeText={setPassword}
                placeholder="Enter a strong, hard-to-crack password."
              />
            </Textarea>
          </FormControl>
          <Button
            className="mt-2"
            onPress={handleGenerate}
            disabled={password.trim().length === 0 || isOnline}
          >
            <ButtonText>
              {isOnline ? "Disconnect Network to Generate" : "Generate Mnemonic"}
            </ButtonText>
          </Button>
        </Card>
      </ThemedView>

      {mnemonic !== "" && (
        <ThemedView style={styles.cardContainer}>
          <Card className="p-0 rounded-lg">
            <FormControl size="sm" className="w-full">
              <FormControlLabel>
                <FormControlLabelText>Mnemonic</FormControlLabelText>
              </FormControlLabel>

              <Grid
                className="gap-2"
                _extra={{
                  className: "grid-cols-12",
                }}
              >
                {mnemonic.split(" ").map((word, index) => (
                  <GridItem
                    key={index}
                    className="bg-background-50 p-1 rounded-md"
                    _extra={{
                      className: "col-span-6",
                    }}
                  >
                    <Box className="flex">
                      <Badge size="md" variant="solid" action="muted">
                        <BadgeText className="font-bold mr-2">
                          {index + 1}
                        </BadgeText>
                        <BadgeText className="normal-case text-lg">{word}</BadgeText>
                      </Badge>
                    </Box>
                  </GridItem>
                ))}
              </Grid>
            </FormControl>
          </Card>

          <CopyButton value={mnemonic} />

          <Card className="p-4 rounded-lg items-center">
            <FormControl size="sm" className="w-full items-center">
              <FormControlLabel>
                <FormControlLabelText>QR Code</FormControlLabelText>
              </FormControlLabel>
              <Box className="mt-2 p-4 bg-white rounded-lg">
                <QRCode value={mnemonic} size={200} />
              </Box>
            </FormControl>
          </Card>
        </ThemedView>
      )}
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  cardContainer: {
    gap: 8,
    marginBottom: 8,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: "absolute",
  },
  warningText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#dc2626",
    marginBottom: 8,
  },
  warningMessage: {
    fontSize: 14,
    color: "#991b1b",
    marginBottom: 8,
    lineHeight: 20,
  },
  warningNote: {
    fontSize: 12,
    color: "#7f1d1d",
    fontStyle: "italic",
  },
});
