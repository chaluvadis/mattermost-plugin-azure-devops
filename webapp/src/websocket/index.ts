import type { GlobalState } from 'mattermost-redux/types/store';
import { toggleIsConnected, toggleIsSubscriptionDeleted } from 'reducers/websocketEvent';
import type { Action, Store } from 'redux';

export function handleConnect(store: Store<GlobalState, Action>) {
    return (_: WebsocketEventParams) => {
        store.dispatch(toggleIsConnected(true) as Action);
    };
}

export function handleDisconnect(store: Store<GlobalState, Action>) {
    return (_: WebsocketEventParams) => {
        store.dispatch(toggleIsConnected(false) as Action);
    };
}

export function handleSubscriptionDeleted(store: Store<GlobalState, Action>) {
    return (_: WebsocketEventParams) => {
        store.dispatch(toggleIsSubscriptionDeleted(true) as Action);
    };
}
