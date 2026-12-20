import pluginConstants from 'pluginConstants';
import LinearLoader from 'components/loader/linear';
import usePluginApi from 'hooks/usePluginApi';
import type { JSX } from 'react';
import { getProjectDetailsState, getWebsocketEventState } from 'selectors';

import AccountNotLinked from './accountNotLinked';
import ProjectDetails from './projectDetails';
import ProjectList from './projectList';

const Rhs = (): JSX.Element => {
    const { state, getApiState } = usePluginApi();
    const { isConnected } = getWebsocketEventState(state);
    const { isLoading } = getApiState(pluginConstants.pluginApiServiceConfigs.getUserDetails.apiServiceName);

    if (isLoading) {
        return <LinearLoader />;
    }

    return (
        <div className="azure-devops-plugin">
            {!isConnected && <AccountNotLinked />}
            {isConnected &&
                (getProjectDetailsState(state).projectID ? (
                    <ProjectDetails {...getProjectDetailsState(state)} />
                ) : (
                    <ProjectList />
                ))}
        </div>
    );
};

export default Rhs;
