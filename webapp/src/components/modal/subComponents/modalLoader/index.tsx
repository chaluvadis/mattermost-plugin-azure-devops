import LinearLoader from 'components/loader/linear';
import type { JSX } from 'react';

import './styles.scss';

type ModalLoaderProps = {
    loading?: boolean;
};

const ModalLoader = ({ loading }: ModalLoaderProps): JSX.Element => (
    <div className="azd-modal__loader-container">{loading && <LinearLoader />}</div>
);

export default ModalLoader;
