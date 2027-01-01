import {memo} from 'react';
import './Sports.scss';
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome';
import {faGamepad} from '@fortawesome/free-solid-svg-icons';
import {Cards} from '../../components/ours';
import { sportsSections } from '../../db/internal';

const Sports = memo(() => {
    return (
        <div className="container-xxl px-5">
            <div className="d-flex align-items-center gap-3">
                <FontAwesomeIcon className="display-5" icon={faGamepad} />
                <h3>Sports update</h3>
            </div>
            <p className="text-secondary mt-2">
                Get the latest sports news and updates from football, tennis, formula one, cricket, NBA, and golf with live scores and stats
            </p>
            <div className="row gap-4 mx-0 my-3">
                {sportsSections.map((each) => {
                    return (
                        <div className="col-12 position-relative cards rounded-4 overflow-hidden bg-warning-subtle col-md p-0">
                            <Cards each={each}/>
                        </div>
                    );
                })}
            </div>
        </div>
    );
});

export default Sports;
