import streamDeck from "@elgato/streamdeck";
import { VoiceOfSeren } from "./actions/voice-of-seren";

streamDeck.actions.registerAction(new VoiceOfSeren());
streamDeck.connect();
