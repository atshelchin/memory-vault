import React from "react";
import { StyleSheet, Platform } from "react-native";

import { HelloWave } from "@/components/HelloWave";
import ParallaxScrollView from "@/components/ParallaxScrollView";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { Card } from "@/components/ui/card";
import { Box } from "@/components/ui/box";
import { Text } from "@/components/ui/text";
import {
  Avatar,
  AvatarFallbackText,
  AvatarImage,
} from "@/components/ui/avatar";
import { Button, ButtonText } from "@/components/ui/button";
import { Divider } from "@/components/ui/divider";
import { Heading } from "@/components/ui/heading";
import { Image } from "@/components/ui/image";
import { VStack } from "@/components/ui/vstack";
import { Textarea, TextareaInput } from "@/components/ui/textarea";
import {
  FormControl,
  FormControlLabel,
  FormControlLabelText,
  FormControlHelper,
  FormControlHelperText,
} from "@/components/ui/form-control";
import { Badge, BadgeIcon, BadgeText } from "@/components/ui/badge";
import { HStack } from "@/components/ui/hstack";
import { Grid, GridItem } from "@/components/ui/grid";
import { sha256 } from "@noble/hashes/sha2";
import * as bip39 from "@scure/bip39";
import { wordlist } from "@scure/bip39/wordlists/english";
import * as Clipboard from "expo-clipboard";
import {
  useToast,
  Toast,
  ToastTitle,
  ToastDescription,
} from "@/components/ui/toast";
import { CopyButton } from "@/components/CopyButton";

export default function HomeScreen() {
  const [password, setPassword] = React.useState("");
  const mnemonic = React.useMemo(() => {
    if (password.length == 0) {
      return "";
    } else {
      return bip39.entropyToMnemonic(sha256(password), wordlist);
    }
  }, [password]);

  const copyToClipboard = async () => {
    await Clipboard.setStringAsync(mnemonic);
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
      <ThemedView style={styles.cardContainer}>
        <Card className="p-0 rounded-lg">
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
            {/* <FormControlHelper>
              <FormControlHelperText>Weak</FormControlHelperText>
            </FormControlHelper> */}
          </FormControl>
        </Card>
      </ThemedView>

      {mnemonic != "" && (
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
                  <Box className="flex col-span-6">
                    <Badge size="md" variant="solid" action="muted">
                      <BadgeText className="font-bold mr-2">
                        {index + 1}
                      </BadgeText>
                      <BadgeText>{word}</BadgeText>
                    </Badge>
                  </Box>
                ))}
              </Grid>
            </FormControl>
          </Card>
         

          <CopyButton value={mnemonic} />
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
});
