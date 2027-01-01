import { memo, useState } from "react";
import { useHover } from "../../functions";

const CookieButton = memo(({color, control = '', onClick, children}) => {
    const {isHover, onMouseEnter, onMouseLeave} = useHover();

    return (
        <button
            type="button"
            onMouseEnter={onMouseEnter}
            onMouseLeave={onMouseLeave}
            onClick={onClick}
            className={`btn btn-sm fw-bold ${control} bg-${color}${isHover ? ' text-light' : `-subtle text-${color}`}`}
        >
            {children}
        </button>
    );
});

const Cookie = memo(() => {
    const [isVisible, setIsVisible] = useState(true);

    if (!isVisible) {
        return null;
    }

    return (
        <aside
            className="cookie border-1 align-items-center rounded-1 py-4 px-4 bg-light shadow position-fixed row g-4 translate-middle-x start-50"
            role="region"
            aria-label="Cookie preferences"
        >
            <div className="col-12 m-md-0 col-md-7">
                <p className="lh-sm">
                    This website stores cookies on your computer. To find out more about the cookies we use, see our{' '}
                    <a href="#" className="text-decoration-underline">
                        Privacy Policy
                    </a>
                </p>
            </div>
            <div className="col-12 m-md-0 d-flex justify-content-center align-items-center col-md-5">
                <CookieButton color="success" onClick={() => setIsVisible(false)}>
                    Accept
                </CookieButton>
                <CookieButton color="danger" control="ms-4" onClick={() => setIsVisible(false)}>
                    Decline
                </CookieButton>
            </div>
        </aside>
    );
});

export default Cookie;