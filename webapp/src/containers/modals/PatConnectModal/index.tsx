import pluginConstants from 'pluginConstants';
import Form from 'components/form';
import Modal from 'components/modal';
import ResultPanel from 'components/resultPanel';
import useApiRequestCompletionState from 'hooks/useApiRequestCompletionState';
import useForm from 'hooks/useForm';
import usePluginApi from 'hooks/usePluginApi';
import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { resetApiRequestCompletionState } from 'reducers/apiRequest';

const PatConnectModal = ({ isVisible, onHide }: { isVisible: boolean; onHide: () => void }) => {
    const { formFields, errorState, onChangeFormField, resetFormFields, isErrorInFormValidation } = useForm(
        pluginConstants.form.patConnectModalFields,
    );
    const { makeApiRequestWithCompletionStatus, getApiState } = usePluginApi();

    const dispatch = useDispatch();

    const [showResultPanel, setShowResultPanel] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');

    const { connectPat } = pluginConstants.pluginApiServiceConfigs;
    const payload = formFields as { personalAccessToken: string };

    // A successful connect can unmount this modal before its request state is reset, so clear it on opening
    useEffect(() => {
        if (isVisible) {
            dispatch(resetApiRequestCompletionState(connectPat.apiServiceName));
        }
    }, [isVisible]);

    // Hides the modal and clears the token and the result of the last attempt
    const resetModalState = () => {
        setShowResultPanel(false);
        setErrorMessage('');
        resetFormFields();
        onHide();
    };

    const onConfirm = () => {
        if (!isErrorInFormValidation()) {
            setErrorMessage('');
            makeApiRequestWithCompletionStatus(connectPat.apiServiceName, payload);
        }
    };

    useApiRequestCompletionState({
        serviceName: connectPat.apiServiceName,
        payload,
        handleSuccess: () => setShowResultPanel(true),
        handleError: () => setErrorMessage(pluginConstants.messages.error.patConnectFailed),
    });

    const { isLoading } = getApiState(connectPat.apiServiceName, payload);

    return (
        <Modal
            show={isVisible}
            title="Connect with Personal Access Token"
            onHide={resetModalState}
            onConfirm={onConfirm}
            confirmBtnText="Connect"
            cancelDisabled={isLoading}
            confirmDisabled={isLoading}
            loading={isLoading}
            showFooter={!showResultPanel}
            error={errorMessage}
        >
            <>
                {showResultPanel ? (
                    <ResultPanel
                        header={pluginConstants.messages.error.patConnected}
                        onSecondaryBtnClick={resetModalState}
                    />
                ) : (
                    <Form
                        key="personalAccessToken"
                        fieldConfig={pluginConstants.form.patConnectModalFields.personalAccessToken}
                        value={formFields.personalAccessToken ?? null}
                        onChange={(newValue) => onChangeFormField('personalAccessToken', newValue)}
                        error={errorState.personalAccessToken}
                        isDisabled={isLoading}
                    />
                )}
            </>
        </Modal>
    );
};

export default PatConnectModal;
