import {memo} from 'react';
import './Sponsored.scss';
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome';
import {faBullhorn} from '@fortawesome/free-solid-svg-icons';
import {AnimatedText, Posts, UserDirect} from '../../components/ours';
import {sponsoredSections} from '../../db/internal';

const Sponsored = memo(() => {
    return (
        <div className="container-xxl px-5">
            <div className="d-flex align-items-center justify-content-between">
                <span className="d-flex align-items-center">
                    <FontAwesomeIcon className="display-4 me-3" icon={faBullhorn} />
                    <h3>Sponsored news</h3>
                </span>
                <p className="text-secondary">
                    <a href="#" className="text-reset">
                        Content by: Bootstrap
                    </a>
                </p>
            </div>
            <div className="row mx-0 my-4">
                {sponsoredSections.map((each, index) => (
                    <Posts each={each} key={index}/>
                ))}
            </div>
        </div>
    );
});

export default Sponsored;
