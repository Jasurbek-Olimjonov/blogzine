import {memo} from 'react';
import './ours.scss';
import {useEffect, useState} from 'react';
import {faArrowUp, faCartShopping} from '@fortawesome/free-solid-svg-icons';
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome';
import {useHover} from '../../functions';
import {users} from '../../db/internal';

const Fixeds = memo(() => {
    const [showArrow, setShowArrow] = useState(false);
    const {isHover, onMouseEnter, onMouseLeave} = useHover();

    useEffect(() => {
        const updateArrowVisibility = () => {
            const {scrollHeight, scrollTop} = document.documentElement;

            setShowArrow(scrollTop > scrollHeight / 8);
        };

        updateArrowVisibility();
        window.addEventListener('scroll', updateArrowVisibility);

        return () => {
            window.removeEventListener('scroll', updateArrowVisibility);
        };
    }, []);

    return (
        <span className="d-flex position-fixed overflow-hidden fixed-actions gap-3 align-items-center">
            <button className="btn btn-danger rounded-1 me-auto">
                <FontAwesomeIcon icon={faCartShopping} /> Buy Template
            </button>

            <a
                href="#to-up"
                onMouseEnter={onMouseEnter}
                onMouseLeave={onMouseLeave}
                className={`btn border-0 ${isHover ? 'bg-primary text-light' : 'bg-info-subtle text-primary'} rounded-circle to-up ${showArrow ? '' : 'hide-element'}`}
            >
                <FontAwesomeIcon icon={faArrowUp} />
            </a>
        </span>
    );
});

const AnimatedText = memo(({hover, className = '', children}) => (
    <span className={`text-animate ${className} ${hover ? 'text-animate-hover' : ''}`}>{children}</span>
));

const UserDirect = memo(({username, onHoverChange}) => {
    const user = users.find((user) => user.username === username);

    if (!user) {
        throw new Error(`UserDirect could not find a user with username "${username}".`);
    }
    const name = user.username.charAt(0).toUpperCase() + user.username.slice(1);
    const {isHover, onMouseEnter, onMouseLeave} = useHover();

    return (
        <a
            href="#"
            onMouseEnter={() => {
                onMouseEnter();
                onHoverChange?.(true);
            }}
            onMouseLeave={() => {
                onMouseLeave();
                onHoverChange?.(false);
            }}
            className="d-flex align-items-center gap-3"
        >
            <img id="userImage" className="rounded-circle" src={user.img} alt="" />
            <span className="text-secondary">
                by <AnimatedText hover={isHover}>{name}</AnimatedText>
            </span>
        </a>
    );
});

const Author = memo(({each, onHoverChange}) => {
    return (
        <span className="d-flex fw-medium align-items-center text-secondary gap-2">
            <UserDirect username={each.username} onHoverChange={onHoverChange} />
            <span>•</span>
            <span>{each.date}</span>
            {each.read && (
                <>
                    <span>•</span>
                    <span>{`${each.read} min read`}</span>
                </>
            )}
        </span>
    );
});

const Posts = memo(({each}) => {
    const {isHover, onMouseEnter, onMouseLeave} = useHover();
    const [isUserDirectHovered, setIsUserDirectHovered] = useState(false);

    return (
        <a
            href="#"
            onMouseEnter={onMouseEnter}
            onMouseLeave={onMouseLeave}
            className="col-12 col-lg-6 row g-3 text-reset text-decoration-none"
        >
            <div className="col-4 ps-0">
                <div className=" post-images overflow-hidden rounded-3 position-relative">
                    <img src={each.img} alt="" className="position-absolute w-100 position-absolute h-100 translate-middle-x start-50" />
                </div>
            </div>
            <div className="col-8 ps-0 my-flex-column gap-2">
                <span className={`badge d-flex align-items-center gap-2 rounded-1 bg-${each.type.color}-subtle`}>
                    <div className={`pointer rounded-circle bg-${each.type.color}`}></div>
                    <span className={`text-${each.type.color}`}>{each.type.name}</span>
                </span>
                <span>
                    <AnimatedText className="fw-bold lh-base fs-5" hover={isHover && !isUserDirectHovered}>
                        {each.title}
                    </AnimatedText>
                </span>
                <Author each={each} onHoverChange={setIsUserDirectHovered} />
            </div>
        </a>
    );
});

const Cards = memo(({each}) => {

    
    return (
        <a className="">
            <img src={each.img} className="position-absolute z-0 top-50 h-100 translate-middle card-images" alt="" />
        </a>
    );
});

export {AnimatedText, Fixeds, UserDirect, Posts, Cards};
