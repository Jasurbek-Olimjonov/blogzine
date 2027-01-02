import {FontAwesomeIcon} from '@fortawesome/react-fontawesome';
import {faEllipsis, faSearch} from '@fortawesome/free-solid-svg-icons';
import Dropdown from 'react-bootstrap/Dropdown';
import {memo, useEffect, useState} from 'react';
import {logo} from '../../db/external';

import './Header.scss';

const Header = memo(() => {
    const [fixHeader, setFixHeader] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            const {scrollHeight, scrollTop} = document.documentElement;
            setFixHeader(scrollTop > scrollHeight / 8);
        };

        handleScroll();
        window.addEventListener('scroll', handleScroll);

        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    return (
        <div className={`${fixHeader ? 'sticky-top header-fixed shadow' : ''} bg-light`}>
            <header
                className={`container-xxl d-flex px-5 justify-content-between ${fixHeader ? 'py-2' : 'py-4'} align-items-center`}
            >
                <img src={logo} alt="logo" className={`${fixHeader ? 'img-fixed': ''}`} />
                <ul className="d-flex align-items-center fw-medium list-unstyled gap-4">
                    <li>Home</li>
                    <li>Home</li>
                    <li>
                        <Dropdown>
                            <Dropdown.Toggle id="dropdown-toggle" className="all-dropdown-toggle no-after" variant="light">
                                <FontAwesomeIcon icon={faEllipsis} />
                            </Dropdown.Toggle>

                            <Dropdown.Menu id="dropdown-menu" className="all-dropdown-menu" align="end">
                                <Dropdown.Item href="#/action-1">About</Dropdown.Item>
                                <Dropdown.Item href="#/action-2">Newsletter</Dropdown.Item>
                                <Dropdown.Item href="#/action-3">Author</Dropdown.Item>
                                <Dropdown.Item href="#/action-4">#Tags</Dropdown.Item>
                                <Dropdown.Item href="#/action-5">Contact</Dropdown.Item>
                                <Dropdown.Item href="#/action-6" className="d-flex m-0 justify-content-between align-items-center">
                                    <span className="bg-danger badge">2 Job</span> Careers
                                </Dropdown.Item>
                            </Dropdown.Menu>
                        </Dropdown>
                    </li>
                    <li>
                        <button className="btn-danger btn rounded-1">Subscribe!</button>
                    </li>
                    <li>
                        <Dropdown>
                            <Dropdown.Toggle id="search-toggle" className="all-dropdown-toggle no-after" variant="light">
                                <FontAwesomeIcon role="button" icon={faSearch} />
                            </Dropdown.Toggle>

                            <Dropdown.Menu id="search-menu" className="all-dropdown-menu py-2" align="end">
                                <div className="d-flex m-0 align-items-center overflow-hidden ps-3 border-success border">
                                    <input type="text" placeholder="Search" />
                                    <button className="btn btn-success rounded-0">Search</button>
                                </div>
                            </Dropdown.Menu>
                        </Dropdown>
                    </li>
                </ul>
            </header>
        </div>
    );
});

export default Header;
