import streamDeck from "@elgato/streamdeck";

import { WorkspaceAction } from "./actions/workspace-action";

streamDeck.logger.setLevel("info");
streamDeck.actions.registerAction(new WorkspaceAction());
streamDeck.connect();
