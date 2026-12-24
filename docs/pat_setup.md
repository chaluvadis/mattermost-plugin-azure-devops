# Personal Access Token (PAT) Authentication Setup

PAT authentication lets users connect their Mattermost account to Azure DevOps without registering an OAuth application. It works alongside OAuth — existing OAuth users are unaffected.

## Prerequisites

- A Mattermost Azure DevOps plugin installation with an **Encryption Secret** configured (see [Plugin Setup](./plugin_setup.md)). The secret is used to encrypt and store PATs securely.
- An Azure DevOps organization and a Personal Access Token with the required scopes.

## Plugin Configuration

No additional plugin-wide configuration is required for PAT. Configure the plugin as usual via **System Console > Plugins > Mattermost Azure Devops plugin**:

- **Azure Devops API base URL**: `https://dev.azure.com`
- **Encryption Secret**: Regenerate a new encryption secret (used to encrypt PATs at rest).

OAuth fields (App ID, Client Secret) are optional when using only PAT authentication. Leave both empty, or set both.

## Creating a Personal Access Token

1. Log in to your [Azure DevOps organization](https://dev.azure.com).
2. Click your **user profile** (top-right) → **Personal access tokens**.
3. Click **+ New Token**.
4. Enter a name, e.g. "Mattermost Plugin".
5. Set an expiration (or **Custom defined**).
6. Under **Scopes**, select:
   - **Work items** — Read, Write & manage
   - **Build** — Read
   - **Release** — Read, Write, Execute & manage
   - **Code** — Read

   If connecting or creating a subscription fails, check that the token also has **User Profile** — Read, is valid for the organization you use, and that you are an administrator of the project.
7. Click **Create**.
8. Copy the token immediately — it will not be displayed again.

## Connecting via PAT

1. Open the Mattermost right-hand sidebar for the Azure DevOps plugin.
2. Click **"Connect with PAT"**.
3. Paste your PAT into the modal and submit.
4. On success, you will receive a direct message from the Azure DevOps bot with a welcome message.

## Expired or revoked tokens

If Azure DevOps rejects your token, the bot sends you a direct message. Run `/azuredevops disconnect` and then connect again with a new token.

## Disconnecting

Use `/azuredevops disconnect` to remove your Azure DevOps connection (both OAuth and PAT connections are cleared).

## Security

- Treat your PAT like a password — do not share it.
- Revoke tokens at any time from Azure DevOps **Personal access tokens** page.
- PATs are stored encrypted using the plugin's Encryption Secret.
