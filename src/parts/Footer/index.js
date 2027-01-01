import {memo} from 'react';
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome';
import {footerSections} from '../../db/internal';
import {logo} from '../../db/external';
import './Footer.scss';
import { useHover } from '../../functions';


const FooterTag = memo(({name, link, color}) => {
    const {isHover, onMouseEnter, onMouseLeave} = useHover();
    const hoverTextClass = color === 'warning' || color === 'info' ? 'text-dark' : 'text-white';
    const textClass = isHover ? hoverTextClass : `text-${color}-emphasis`;

    return (
        <li>
            <a
                onMouseEnter={onMouseEnter}
                onMouseLeave={onMouseLeave}
                className={`btn btn-sm fw-bold footer-tag bg-${color}${isHover ? '' : '-subtle'} ${textClass} text-nowrap`}
                href={link}
            >
                {name}
            </a>
        </li>
    );
});

const Footer = memo(() => {
    return (
        <footer className="container-xxl px-5">
            <div className="row mx-0 g-3 gx-5 border-top py-5 mb-5">
                <div className="col-12 ps-0 col-md-6 col-lg-4 mb-4">
                    <img src={logo} alt="" />
                    <p className="mt-4 text-muted lh-base mb-5">
                        The next-generation blog, news, and magazine theme for you to start sharing your stories today! This Bootstrap 5
                        based theme is ideal for all types of sites that deliver the news
                    </p>
                    <p>©2024 Webestica. All rights reserved</p>
                </div>
                {footerSections.map(({header, options}) => {

                    if (header === 'Navigation') {
                        const middle = Math.ceil(options.length / 2);
                        const columns = [options.slice(0, middle), options.slice(middle)];

                        return (
                            <section className="col-12 ps-0 col-md-6 col-lg-3" key={header}>
                                <h2 className="fs-5">{header}</h2>
                                <div className="row mt-4">
                                    {columns.map((column, index) => (
                                        <ul className="list-unstyled col-6 mb-0" key={index}>
                                            {column.map(({name, link, jobs}) => (
                                                <li className="mb-3" key={name}>
                                                    <a href={link}>{name}</a>
                                                    {jobs && (
                                                        <span className="badge bg-danger ms-2">
                                                            {jobs} {jobs === 1 ? 'Job' : 'Jobs'}
                                                        </span>
                                                    )}
                                                </li>
                                            ))}
                                        </ul>
                                    ))}
                                </div>
                            </section>
                        );
                    }

                    if (header === 'Browse by Tag') {
                        return (
                            <section className="col-12 ps-0 col-sm-6 col-lg-3" key={header}>
                                <h2 className="fs-5">{header}</h2>
                                <ul className="list-unstyled d-flex flex-wrap gap-2 mt-5">
                                    {options.map((tag) => (
                                        <FooterTag key={tag.name} {...tag} />
                                    ))}
                                </ul>
                            </section>
                        );
                    }

                    return (
                        <section className="col-12 col-sm-6 ps-0 col-lg-2" key={header}>
                            <h2 className="fs-5">{header}</h2>
                            <ul className="list-unstyled mt-5 d-flex flex-column gap-3">
                                {options.map(({name, link, icon}) => (
                                    <li key={name}>
                                        <a className="d-flex align-items-center gap-2" href={link} title={name}>
                                            <FontAwesomeIcon icon={icon} />
                                            <span>{name}</span>
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </section>
                    );
                })}
            </div>
        </footer>
    );
});

export default Footer;
