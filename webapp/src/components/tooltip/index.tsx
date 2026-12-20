import type { JSX } from 'react';
import { OverlayTrigger, Tooltip as ReactTooltip } from 'react-bootstrap';

// Styles
import './styles.scss';

type TooltipPlacement =
    | 'auto-start'
    | 'auto'
    | 'auto-end'
    | 'top-start'
    | 'top'
    | 'top-end'
    | 'right-start'
    | 'right'
    | 'right-end'
    | 'bottom-end'
    | 'bottom'
    | 'bottom-start'
    | 'left-end'
    | 'left'
    | 'left-start';

type TooltipProps = {
    tooltipContent: JSX.Element | string;
    children: JSX.Element;
    placement?: TooltipPlacement;
};

const Tooltip = ({ tooltipContent, children, placement = 'top' }: TooltipProps) => (
    <OverlayTrigger
        placement={placement}
        overlay={
            <ReactTooltip
                id="tooltip"
                className="azd-tooltip-wrapper"
                placement={placement}
            >
                {tooltipContent}
            </ReactTooltip>
        }
    >
        {children}
    </OverlayTrigger>
);

export default Tooltip;
