import { combineReducers } from 'redux';

import { azureDevOpsPluginApi } from 'services';
import apiRequestCompletionSlice from './apiRequest';
import globalModalSlice from './globalModal';
import linkProjectModalSlice from './linkModal';
import projectDetailsSlice from './projectDetails';
import subscriptionModalSlice from './subscribeModal';
import createTaskModalSlice from './taskModal';
import websocketEventSlice from './websocketEvent';

const reducers = combineReducers({
    apiRequestCompletionSlice,
    globalModalSlice,
    linkProjectModalSlice,
    createTaskModalSlice,
    subscriptionModalSlice,
    projectDetailsSlice,
    websocketEventSlice,
    [azureDevOpsPluginApi.reducerPath]: azureDevOpsPluginApi.reducer,
});

export default reducers;
