import streamDeck from "@elgato/streamdeck";
import { GameClock } from "./actions/game-clock";
import { VoiceOfSeren } from "./actions/voice-of-seren";

streamDeck.actions.registerAction(new VoiceOfSeren());
streamDeck.actions.registerAction(new GameClock());
streamDeck.connect();
