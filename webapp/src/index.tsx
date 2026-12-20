import Constants from 'pluginConstants';
import { ChannelHeaderButton } from 'components/buttons/channelHeaderButton';
import LinkModal from 'containers/modals/LinkModal';
import PatConnectModal from 'containers/modals/PatConnectModal';
import SubscribeModal from 'containers/modals/SubscribeModal';
import TaskModal from 'containers/modals/TaskModal';
import Rhs from 'containers/Rhs';
import Hooks from 'hooks';
import type { GlobalState } from 'mattermost-redux/types/store';
import reducer from 'reducers';
import type { Action, Store } from 'redux';
import { handleConnect, handleDisconnect, handleSubscriptionDeleted } from 'websocket';

import App from './app';
import manifest from './manifest';
// eslint-disable-next-line import/no-unresolved
import type { PluginRegistry } from './types/mattermostWebapp';

export default class Plugin {
    public async initialize(registry: PluginRegistry, store: Store<GlobalState, Action>) {
        registry.registerReducer(reducer);

        registry.registerRootComponent(App);
        registry.registerRootComponent(TaskModal);
        registry.registerRootComponent(LinkModal);
        registry.registerRootComponent(SubscribeModal);
        registry.registerRootComponent(PatConnectModal);

        registry.registerWebSocketEventHandler(`custom_${Constants.common.pluginId}_connect`, handleConnect(store));

        registry.registerWebSocketEventHandler(
            `custom_${Constants.common.pluginId}_disconnect`,
            handleDisconnect(store),
        );

        registry.registerWebSocketEventHandler(
            `custom_${Constants.common.pluginId}_subscription_deleted`,
            handleSubscriptionDeleted(store),
        );

        const { showRHSPlugin } = registry.registerRightHandSidebarComponent(Rhs, Constants.common.RightSidebarHeader);

        const hooks = new Hooks(store);
        registry.registerSlashCommandWillBePostedHook(hooks.slashCommandWillBePostedHook);

        registry.registerChannelHeaderButtonAction(
            <ChannelHeaderButton />,
            () => store.dispatch(showRHSPlugin),
            null,
            Constants.common.AzureDevops,
        );
    }
}

declare global {
    interface Window {
        registerPlugin(id: string, plugin: Plugin): void;
    }
}

window.registerPlugin(manifest.id, new Plugin());
